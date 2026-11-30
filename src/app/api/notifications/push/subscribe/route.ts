import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const SUBSCRIPTIONS_FILE = path.join(process.cwd(), 'logs', 'push-subscriptions.json');

function getStoredSubscriptions(): any[] {
  try {
    if (fs.existsSync(SUBSCRIPTIONS_FILE)) {
      const content = fs.readFileSync(SUBSCRIPTIONS_FILE, 'utf-8');
      return JSON.parse(content) || [];
    }
  } catch (e) {}
  return [];
}

function saveSubscription(sub: any) {
  try {
    const logsDir = path.join(process.cwd(), 'logs');
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }
    const current = getStoredSubscriptions();
    const filtered = current.filter((item) => item.endpoint !== sub.endpoint);
    filtered.push({
      ...sub,
      updatedAt: new Date().toISOString(),
    });
    fs.writeFileSync(SUBSCRIPTIONS_FILE, JSON.stringify(filtered, null, 2), 'utf-8');
  } catch (e) {
    console.error('[PushSubscription] Erreur sauvegarde:', e);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body || !body.subscription) {
      return NextResponse.json({ success: false, error: 'Subscription manquante' }, { status: 400 });
    }

    saveSubscription({
      subscription: body.subscription,
      userEmail: body.userEmail || '',
      userPhone: body.userPhone || '',
      role: body.role || '',
      platform: body.platform || 'web',
    });

    return NextResponse.json({
      success: true,
      message: 'Abonnement Push pour écran verrouillé enregistré avec succès.',
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Erreur interne' },
      { status: 500 }
    );
  }
}
