import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';
import {
  LeaseInvitationData,
  TenantInvitationData,
  buildLeaseInvitationTextMessage,
  buildLeaseEmailSubject,
  buildLeaseEmailPlainText,
  buildLeaseEmailHtml,
  buildTenantInvitationTextMessage,
  buildTenantEmailSubject,
  buildTenantEmailPlainText,
  buildTenantEmailHtml,
  buildTenantMailtoUrl,
  buildTenantGmailComposeUrl,
  buildWhatsAppUrl,
  buildSmsUri,
  buildMailtoUrl,
  buildGmailComposeUrl,
  sanitizePhoneNumber,
} from '@/lib/services/notification-dispatch-service';

// Journalisation locale des notifications pour audit et traçabilité
function appendNotificationLog(entry: {
  timestamp: string;
  type: string;
  recipientName: string;
  recipientEmail: string;
  recipientPhone: string;
  leaseId: string;
  emailSent: boolean;
  emailProvider: string;
  smsSent: boolean;
  smsProvider: string;
  notes?: string;
}) {
  const line = `[${entry.timestamp}] TYPE=${entry.type} LEASE=${entry.leaseId} TO="${entry.recipientName}" EMAIL=${entry.recipientEmail} (${entry.emailSent ? 'SENT:' + entry.emailProvider : 'SKIPPED/NOT_CONFIGURED'}) PHONE=${entry.recipientPhone} (${entry.smsSent ? 'SENT:' + entry.smsProvider : 'READY_VIA_DEEP_LINK'}) NOTES=${entry.notes || 'OK'}`;
  if (process.env.VERCEL) {
    console.info('[NotificationLog]', line);
    return;
  }
  try {
    const logsDir = path.join(process.cwd(), 'logs');
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }
    const logFilePath = path.join(logsDir, 'notifications.log');
    fs.appendFileSync(logFilePath, `${line}\n`, 'utf-8');
  } catch (err) {
    console.error('[NotificationLog] Erreur lors de l’écriture du journal:', err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const isTenantInvite = Boolean(
      body.type === 'TENANT_INVITE' ||
      body.isGeneralInvite ||
      (!body.leaseId && !body.rent)
    );

    let textMessage: string;
    let emailSubject: string;
    let emailPlainText: string;
    let emailHtml: string;
    let whatsappUrl: string;
    let smsUri: string;
    let mailtoUrl: string;
    let gmailUrl: string;

    const recipientName = String(body.recipientName || 'Locataire').trim();
    const recipientEmail = String(body.recipientEmail || '').trim();
    const recipientPhone = String(body.recipientPhone || '').trim();
    const landlordName = String(body.landlordName || 'Le Bailleur').trim();
    const landlordEmail = String(body.landlordEmail || '').trim();
    const shouldSendEmail = body.sendEmail !== false;
    const shouldSendSms = body.sendSms !== false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const hasValidEmail = Boolean(recipientEmail && emailRegex.test(recipientEmail));
    const hasValidReplyTo = Boolean(landlordEmail && emailRegex.test(landlordEmail));

    const invitationData: LeaseInvitationData = {
      recipientName,
      recipientEmail,
      recipientPhone,
      leaseId: body.leaseId || (isTenantInvite ? 'LOCA-INV' : 'BAIL-2026'),
      propertyName: body.propertyName || 'Logement',
      unitNumber: body.unitNumber || 'Lot',
      rent: Number(body.rent) || 0,
      deposit: body.deposit ? Number(body.deposit) : undefined,
      utilitiesDeposit: body.utilitiesDeposit ? Number(body.utilitiesDeposit) : undefined,
      totalDueAtEntry: body.totalDueAtEntry ? Number(body.totalDueAtEntry) : undefined,
      portalUrl: body.portalUrl || (process.env.NEXT_PUBLIC_APP_URL ? `${process.env.NEXT_PUBLIC_APP_URL}/portal` : 'https://locagestion.site/portal'),
      appDownloadUrl: body.appDownloadUrl || (process.env.NEXT_PUBLIC_APP_URL ? `${process.env.NEXT_PUBLIC_APP_URL}/download` : 'https://locagestion.site/download'),
      invitationCode: body.invitationCode || 'LOCA-INV-7842',
      landlordName,
      countryName: body.countryName,
      governingLaw: body.governingLaw,
    };

    if (isTenantInvite) {
      const tenantData: TenantInvitationData = {
        recipientName,
        recipientEmail,
        recipientPhone,
        portalUrl: invitationData.portalUrl,
        appDownloadUrl: invitationData.appDownloadUrl,
        invitationCode: invitationData.invitationCode,
        landlordName,
        propertyName: body.propertyName,
      };

      textMessage = buildTenantInvitationTextMessage(tenantData);
      emailSubject = buildTenantEmailSubject(tenantData);
      emailPlainText = buildTenantEmailPlainText(tenantData);
      emailHtml = buildTenantEmailHtml(tenantData);
      whatsappUrl = buildWhatsAppUrl(recipientPhone, textMessage);
      smsUri = buildSmsUri(recipientPhone, textMessage);
      mailtoUrl = buildTenantMailtoUrl(tenantData);
      gmailUrl = buildTenantGmailComposeUrl(tenantData);
    } else {
      textMessage = buildLeaseInvitationTextMessage(invitationData);
      emailSubject = buildLeaseEmailSubject(invitationData);
      emailPlainText = buildLeaseEmailPlainText(invitationData);
      emailHtml = buildLeaseEmailHtml(invitationData);
      whatsappUrl = buildWhatsAppUrl(invitationData.recipientPhone, textMessage);
      smsUri = buildSmsUri(invitationData.recipientPhone, textMessage);
      mailtoUrl = buildMailtoUrl(invitationData);
      gmailUrl = buildGmailComposeUrl(invitationData);
    }

    let emailSent = false;
    let emailProvider = 'none';
    let emailError: string | null = null;

    // 1. TENTATIVE D'EXPÉDITION EMAIL VIA SMTP / SERVICE CONFIGURÉ (strictement via variables d'environnement)
    const smtpHost = (process.env.SMTP_HOST || process.env.EMAIL_SERVER_HOST || 'smtp.gmail.com').trim();
    const smtpPort = Number((process.env.SMTP_PORT || process.env.EMAIL_SERVER_PORT || '465').trim()) || 465;
    const smtpUser = (process.env.SMTP_USER || process.env.EMAIL_SERVER_USER || '').trim();
    const smtpPass = (process.env.SMTP_PASS || process.env.EMAIL_SERVER_PASSWORD || '').trim();
    const smtpFrom = (
      process.env.SMTP_FROM ||
      process.env.EMAIL_FROM ||
      (smtpUser ? `"LOCAGESTION" <${smtpUser}>` : '"LOCAGESTION" <no-reply@locagestion.site>')
    ).trim();

    if (!shouldSendEmail) {
      emailProvider = 'disabled_by_sender';
      emailError = 'Notification par email désactivée pour cet envoi.';
    } else if (!recipientEmail) {
      emailProvider = 'missing_email';
      emailError = 'Aucune adresse email renseignée pour le locataire.';
    } else if (!hasValidEmail) {
      emailProvider = 'invalid_email';
      emailError = `Adresse email invalide : « ${recipientEmail} ».`;
    } else if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          connectionTimeout: 10000,
          greetingTimeout: 10000,
          socketTimeout: 15000,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: smtpFrom,
          to: recipientEmail,
          ...(hasValidReplyTo ? { replyTo: landlordEmail } : {}),
          subject: emailSubject,
          text: emailPlainText,
          html: emailHtml,
        });

        emailSent = true;
        emailProvider = `smtp://${smtpHost}`;
      } catch (err: any) {
        emailError = err?.message || 'Erreur inconnue lors de l’envoi SMTP';
        console.error('[NotificationAPI] Erreur SMTP:', err);
      }
    } else {
      emailError = 'Configuration SMTP serveur manquante.';
    }

    // 1.1 FALLBACK AUTOMATIQUE RESEND SI CONFIGURÉ ET SI SMTP ÉCHOUE
    if (!emailSent && shouldSendEmail && hasValidEmail) {
      const resendApiKey = (process.env.RESEND_API_KEY || '').trim();
      const resendFrom = (process.env.RESEND_FROM || 'LOCAGESTION <onboarding@resend.dev>').trim();
      if (resendApiKey) {
        try {
          const resendRes = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${resendApiKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              from: resendFrom,
              to: recipientEmail,
              ...(hasValidReplyTo ? { reply_to: landlordEmail } : {}),
              subject: emailSubject,
              html: emailHtml,
              text: emailPlainText,
            }),
          });
          const resendData = await resendRes.json();
          if (resendRes.ok && resendData?.id) {
            emailSent = true;
            emailProvider = 'resend';
            emailError = null;
          } else {
            console.warn('[NotificationAPI] Resend non livré:', resendData);
            if (!emailError && resendData?.message) {
              emailError = `Resend : ${resendData.message}`;
            }
          }
        } catch (resendErr: any) {
          console.error('[NotificationAPI] Erreur Resend fallback:', resendErr);
        }
      }
    }

    // 2. TENTATIVE D'EXPÉDITION SMS VIA PASSERELLE
    let smsSent = false;
    let smsProvider = 'none';
    let smsError: string | null = null;

    const twilioSid = (process.env.TWILIO_ACCOUNT_SID || '').trim();
    const twilioToken = (process.env.TWILIO_AUTH_TOKEN || '').trim();
    const twilioFrom = (process.env.TWILIO_PHONE_NUMBER || '').trim();
    const termiiApiKey = (process.env.TERMII_API_KEY || '').trim();
    const termiiSenderId = (process.env.TERMII_SENDER_ID || 'LOCAGESTION').trim();
    const brevoApiKey = (process.env.BREVO_API_KEY || '').trim();
    const brevoSmsSender = (process.env.BREVO_SMS_SENDER || 'LOCAGESTION').trim().slice(0, 11);

    const cleanRecipientPhone = sanitizePhoneNumber(invitationData.recipientPhone);

    if (!shouldSendSms) {
      smsProvider = 'disabled_by_sender';
      smsError = 'Notification SMS désactivée pour cet envoi.';
    } else if (!cleanRecipientPhone) {
      smsProvider = 'missing_phone';
      smsError = 'Aucun numéro de téléphone renseigné pour le locataire.';
    } else if (twilioSid && twilioToken && twilioFrom) {
      try {
        const auth = Buffer.from(`${twilioSid}:${twilioToken}`).toString('base64');
        const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`, {
          method: 'POST',
          headers: {
            Authorization: `Basic ${auth}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            To: `+${cleanRecipientPhone}`,
            From: twilioFrom,
            Body: textMessage,
          }).toString(),
        });
        if (res.ok) {
          smsSent = true;
          smsProvider = 'twilio';
        } else {
          const twilioErr = await res.text();
          smsError = `Twilio HTTP ${res.status}: ${twilioErr}`;
        }
      } catch (err: any) {
        smsError = err?.message || 'Erreur Twilio';
      }
    } else if (termiiApiKey) {
      try {
        const res = await fetch('https://api.ng.termii.com/api/sms/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: cleanRecipientPhone,
            from: termiiSenderId,
            sms: textMessage,
            type: 'plain',
            channel: 'generic',
            api_key: termiiApiKey,
          }),
        });
        if (res.ok) {
          smsSent = true;
          smsProvider = 'termii';
        } else {
          smsError = `Termii HTTP ${res.status}`;
        }
      } catch (err: any) {
        smsError = err?.message || 'Erreur Termii';
      }
    } else if (brevoApiKey) {
      try {
        const res = await fetch('https://api.brevo.com/v3/transactionalSMS/sms', {
          method: 'POST',
          headers: {
            'api-key': brevoApiKey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            sender: brevoSmsSender,
            recipient: `+${cleanRecipientPhone}`,
            content: textMessage.slice(0, 480),
            type: 'transactional',
          }),
        });
        if (res.ok) {
          smsSent = true;
          smsProvider = 'brevo';
        } else {
          smsError = `Brevo SMS HTTP ${res.status}`;
        }
      } catch (err: any) {
        smsError = err?.message || 'Erreur Brevo SMS';
      }
    } else {
      smsProvider = 'unconfigured';
      smsError = 'Passerelle SMS automatique non configurée sur le serveur (utilisez le bouton SMS Direct ou WhatsApp ci-dessous).';
    }

    // 3. ENREGISTREMENT AU JOURNAL
    appendNotificationLog({
      timestamp: new Date().toISOString(),
      type: isTenantInvite ? 'TENANT_INVITATION' : 'LEASE_INVITATION',
      recipientName: invitationData.recipientName,
      recipientEmail: invitationData.recipientEmail,
      recipientPhone: invitationData.recipientPhone,
      leaseId: invitationData.leaseId,
      emailSent,
      emailProvider,
      smsSent,
      smsProvider,
      notes: `Email: ${emailSent ? 'OK' : emailError} | SMS: ${smsSent ? 'OK' : smsError}`,
    });

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      leaseId: invitationData.leaseId,
      recipient: {
        name: invitationData.recipientName,
        email: invitationData.recipientEmail,
        phone: invitationData.recipientPhone,
        cleanPhone: cleanRecipientPhone,
      },
      emailStatus: {
        sent: emailSent,
        provider: emailProvider,
        error: emailError,
      },
      smsStatus: {
        sent: smsSent,
        provider: smsProvider,
        error: smsError,
      },
      deepLinks: {
        whatsappUrl,
        smsUri,
        mailtoUrl,
        gmailUrl,
      },
      textMessage,
      emailSubject,
    });
  } catch (error: any) {
    console.error('[NotificationAPI] Erreur globale:', error);
    return NextResponse.json(
      {
        success: false,
        error: error?.message || 'Erreur interne du serveur lors du dispatch de notification',
      },
      { status: 500 }
    );
  }
}

