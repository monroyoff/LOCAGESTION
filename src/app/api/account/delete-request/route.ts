import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import {
  readJsonFile,
  writeJsonFile,
  hydrateFilesFromCloud,
  flushPendingCloudWrites,
} from '@/lib/server/server-store';
import { escapeHtml } from '@/lib/server/session';

export const dynamic = 'force-dynamic';

const DELETION_REQUESTS_FILE = 'deletion_requests.json';

/**
 * POST /api/account/delete-request
 * Enregistre réellement la demande de suppression de compte (conformité Google Play Account Deletion & RGPD)
 * et envoie une confirmation email au demandeur ainsi qu'à l'équipe support LOCAGESTION.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body?.email || '').trim().toLowerCase();
    const matricule = String(body?.matricule || '').trim();
    const reason = String(body?.reason || '').trim().slice(0, 1000);

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Veuillez renseigner une adresse email valide.' },
        { status: 400 }
      );
    }

    const ticketId = `DEL-${crypto.randomInt(100000, 999999)}`;
    const now = new Date().toISOString();

    await hydrateFilesFromCloud([DELETION_REQUESTS_FILE], { force: true });
    const existing = readJsonFile<any[]>(DELETION_REQUESTS_FILE, [], 'id');
    const record = {
      id: ticketId,
      email,
      matricule: matricule || null,
      reason: reason || null,
      status: 'pending_review',
      createdAt: now,
    };
    writeJsonFile(DELETION_REQUESTS_FILE, [record, ...existing]);
    await flushPendingCloudWrites();

    // Notification email réelle si SMTP configuré
    const smtpUser = (process.env.SMTP_USER || '').trim();
    const smtpPass = (process.env.SMTP_PASS || '').trim();
    if (smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'smtp.gmail.com',
          port: Number(process.env.SMTP_PORT) || 465,
          secure: (Number(process.env.SMTP_PORT) || 465) === 465,
          auth: { user: smtpUser, pass: smtpPass },
        });

        await transporter.sendMail({
          from: process.env.SMTP_FROM || `"LOCAGESTION Protection Données" <${smtpUser}>`,
          to: [email, smtpUser],
          subject: `[LOCAGESTION] Confirmation de demande de suppression de compte (${ticketId})`,
          html: `
            <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#0e1117;color:#fff;border-radius:16px;">
              <h2 style="margin:0 0 12px 0;color:#f43f5e;">Demande de suppression enregistrée</h2>
              <p style="font-size:14px;color:#cbd5e1;line-height:1.6;">
                Votre demande de suppression de compte et de données personnelles sur <strong>LOCAGESTION</strong> a bien été enregistrée sous la référence <strong>${escapeHtml(ticketId)}</strong>.
              </p>
              <p style="font-size:13px;color:#94a3b8;">
                <strong>Email concerné :</strong> ${escapeHtml(email)}<br/>
                <strong>Matricule :</strong> ${escapeHtml(matricule || 'Non précisé')}<br/>
                <strong>Délai légal de traitement :</strong> 72 heures ouvrées maximum (avec conservation légale stricte des quittances/baux fiscaux si requis par la loi).
              </p>
            </div>
          `,
        });
      } catch (mailErr: any) {
        console.warn('[delete-request] SMTP notification warning:', mailErr?.message);
      }
    }

    return NextResponse.json({
      success: true,
      ticketId,
      createdAt: now,
      message: 'Votre demande de suppression a été enregistrée et transmise à notre équipe conformité.',
    });
  } catch {
    return NextResponse.json(
      { success: false, error: 'Impossible d’enregistrer votre demande pour le moment.' },
      { status: 500 }
    );
  }
}
