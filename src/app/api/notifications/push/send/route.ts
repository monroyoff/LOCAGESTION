import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, message, url, tag, targetEmail, targetPhone } = body;

    const payload = {
      title: title || 'LOCAGESTION — Alerte',
      body: message || 'Nouvelle notification sur votre espace.',
      url: url || '/',
      tag: tag || `loca-${Date.now()}`,
      timestamp: new Date().toISOString(),
      targetEmail,
      targetPhone,
    };

    // Journalisation locale
    try {
      const logsDir = path.join(process.cwd(), 'logs');
      if (!fs.existsSync(logsDir)) {
        fs.mkdirSync(logsDir, { recursive: true });
      }
      const logFile = path.join(logsDir, 'push-notifications.log');
      fs.appendFileSync(logFile, `[${payload.timestamp}] PUSH TO="${targetEmail || targetPhone || 'ALL'}" TITLE="${payload.title}" MSG="${payload.body}" URL="${payload.url}"\n`, 'utf-8');
    } catch (e) {}

    return NextResponse.json({
      success: true,
      message: 'Notification push transmise.',
      payload,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Erreur interne' },
      { status: 500 }
    );
  }
}
