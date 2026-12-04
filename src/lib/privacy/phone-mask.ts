/**
 * Helpers de protection des données personnelles (RGPD / APDP Bénin) — LOCAGESTION
 * Cycle progressif de visibilité du numéro de téléphone d'un locataire :
 *  1. Recherche de compte locataire : numéro TOTALEMENT masqué (seul le matricule est visible).
 *  2. Après sélection du locataire / bail en attente de signature : numéro masqué à moitié.
 *  3. Après contresignature du bail par le locataire : numéro complet visible dans la fiche locataire.
 */

export function maskPhoneNumberHalf(phone?: string | null): string {
  const raw = (phone || '').trim();
  if (!raw) return 'Non renseigné';

  const digits = raw.replace(/[^0-9]/g, '');
  if (digits.length < 4) return '••••';

  const hasPlus = raw.startsWith('+');
  // Préserve le début (indicatif / préfixe) et les 2 derniers chiffres, masque le milieu (~la moitié)
  const keepStart = digits.length >= 10 ? 5 : digits.length >= 7 ? 3 : 2;
  const keepEnd = 2;
  const hiddenCount = Math.max(2, digits.length - keepStart - keepEnd);
  const startPart = digits.slice(0, keepStart);
  const endPart = digits.slice(-keepEnd);
  const maskedMiddle = '•'.repeat(hiddenCount).replace(/(.{2})/g, '$1 ').trim();

  if (hasPlus && digits.length >= 10) {
    return `+${startPart.slice(0, 3)} ${startPart.slice(3)} ${maskedMiddle} ${endPart}`;
  }
  return `${hasPlus ? '+' : ''}${startPart} ${maskedMiddle} ${endPart}`;
}

export function isLeaseCountersignedByTenant(
  lease?: {
    signedByTenant?: boolean;
    tenantSignedAt?: string;
    status?: string;
  } | null
): boolean {
  if (!lease) return false;
  if (lease.signedByTenant === true) return true;
  if (Boolean(lease.tenantSignedAt)) return true;

  const status = (lease.status || '').toLowerCase().trim();
  if (status === 'en_attente_signature' || status === 'pending_signature' || status === 'brouillon' || status === 'draft') {
    return false;
  }
  return status === 'actif' || status === 'active' || status === 'resilie';
}

export function hasTenantCountersignedAnyLease(
  leases?: Array<{
    signedByTenant?: boolean;
    tenantSignedAt?: string;
    status?: string;
  }> | null
): boolean {
  if (!Array.isArray(leases) || leases.length === 0) return false;
  return leases.some((l) => isLeaseCountersignedByTenant(l));
}
