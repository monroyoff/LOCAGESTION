'use client';

import React, { useState, useRef } from 'react';
import {
  X,
  CreditCard,
  FileText,
  UploadCloud,
  Eye,
  Trash2,
  Download,
  CheckCircle2,
  Phone,
  Mail,
  ShieldCheck,
  User,
  Sparkles,
  Maximize2,
  Plus,
  Fingerprint,
} from 'lucide-react';
import { Lease, TenantIdentityDocument, LeaseService } from '@/lib/services/lease-service';
import { notifySave } from '@/lib/notifications/action-notifier';

interface TenantIdentityModalProps {
  isOpen: boolean;
  onClose: () => void;
  lease: Lease | null;
  readOnly?: boolean;
  onUpdate?: (updatedDocs: TenantIdentityDocument[]) => void;
}

const DOCUMENT_TYPES = [
  'CIP / CNI Recto',
  'CIP / CNI Verso',
  'Passeport Biométrique',
  'Attestation IFU',
  'Permis de Conduire',
  'Carte de Séjour',
  'Justificatif de Domicile',
  'Autre Pièce Officielle',
];

// Compression d'image côté client via Canvas pour ne pas surcharger le stockage
async function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const maxDim = 1600;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(e.target?.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        resolve(dataUrl);
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function TenantIdentityModal({
  isOpen,
  onClose,
  lease,
  readOnly = false,
  onUpdate,
}: TenantIdentityModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [lightboxDoc, setLightboxDoc] = useState<TenantIdentityDocument | null>(null);
  const [selectedType, setSelectedType] = useState<string>('CIP / CNI Recto');
  const [customLabel, setCustomLabel] = useState<string>('');
  const [isUploading, setIsUploading] = useState<boolean>(false);

  if (!isOpen || !lease) return null;

  const docs = lease.identityDocuments || [];

  // Téléversement d'une nouvelle pièce d'identité
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    try {
      const file = files[0];
      const dataUrl = await compressImage(file);
      const now = new Date();
      const dateFormatted = now.toLocaleDateString('fr-FR');
      const timeFormatted = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

      const newDoc: TenantIdentityDocument = {
        id: `doc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        label: customLabel.trim() || `${selectedType} - ${lease.tenant}`,
        type: selectedType,
        url: dataUrl,
        createdAt: `${dateFormatted} à ${timeFormatted}`,
        fileSizeKb: Math.round(dataUrl.length / 1024),
      };

      const updated = [...docs, newDoc];
      LeaseService.addIdentityDocumentToLease(lease.id, newDoc);
      if (onUpdate) onUpdate(updated);

      setCustomLabel('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      notifySave(`Document « ${newDoc.label} » ajouté avec succès au dossier du locataire.`, 'Document enregistré !');
    } catch (err) {
      console.error('Erreur compression image:', err);
    } finally {
      setIsUploading(false);
    }
  };

  // Suppression d'un document
  const handleDeleteDoc = (docId: string) => {
    if (confirm('Voulez-vous vraiment retirer cette pièce justificative du bail ?')) {
      LeaseService.removeIdentityDocumentFromLease(lease.id, docId);
      const updated = docs.filter((d) => d.id !== docId);
      if (onUpdate) onUpdate(updated);
      notifySave('Pièce justificative retirée du dossier.', 'Document supprimé');
    }
  };

  // Téléchargement direct du fichier
  const handleDownload = (doc: TenantIdentityDocument) => {
    const link = document.createElement('a');
    link.href = doc.url;
    link.download = `${lease.id}_${doc.label.replace(/\s+/g, '_')}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200">
        <div className="relative w-full max-w-4xl max-h-[92vh] bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden">
          {/* HEADER MODAL */}
          <div className="p-4 sm:p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-purple-500/20 text-purple-300 flex items-center justify-center shrink-0 border border-purple-400/30 shadow-md">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-sm sm:text-base font-black tracking-tight">
                    Dossier d'Identité &amp; Justificatifs du Locataire
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono">
                    {lease.id}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {docs.length} document{docs.length > 1 ? 's' : ''} scellé{docs.length > 1 ? 's' : ''}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-0.5">
                  Titulaire du contrat : <strong className="text-white">{lease.tenant}</strong> • {lease.property} ({lease.unit})
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
              title="Fermer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* CORPS DE LA MODALE */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
            {/* 1. CARTE RÉCAPITULATIVE DES DONNÉES D'IDENTITÉ */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Titulaire &amp; Matricule
                </span>
                <span className="font-black text-slate-900 block mt-0.5">{lease.tenant}</span>
                {lease.tenantMatricule && (
                  <span className="font-mono text-[10px] text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded border border-purple-200 inline-block mt-0.5">
                    {lease.tenantMatricule}
                  </span>
                )}
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Pièce d'Identité Officielle
                </span>
                <span className="font-bold text-slate-800 block mt-0.5">
                  {lease.tenantIdType || 'CIP / CNI'}
                </span>
                <span className="font-mono text-xs font-black text-brand-600 block">
                  N° {lease.tenantIdNumber || 'Non renseigné'}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Numéro IFU DGI (Preneur)
                </span>
                <span className="font-mono text-xs font-black text-slate-900 block mt-0.5">
                  {lease.tenantIfu ? `IFU : ${lease.tenantIfu}` : 'Non renseigné'}
                </span>
                <span className="text-[10px] text-slate-500 block">
                  Enregistrement fiscal officiel
                </span>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Coordonnées Téléphoniques
                </span>
                <span className="font-mono font-bold text-slate-800 flex items-center gap-1.5 mt-0.5">
                  <Phone className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{lease.tenantPhone || 'Non renseigné'}</span>
                </span>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Adresse Email
                </span>
                <span className="font-bold text-slate-800 flex items-center gap-1.5 mt-0.5 truncate">
                  <Mail className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span className="truncate">{lease.tenantEmail || 'Non renseigné'}</span>
                </span>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Domicile / Résidence du Locataire
                </span>
                <span className="font-medium text-slate-700 block mt-0.5 truncate">
                  {lease.tenantAddress || 'Haie Vive, Cotonou'}
                </span>
              </div>
            </div>

            {/* 2. ZONE D'AJOUT DE DOCUMENT (SI NON LECTURE SEULE) */}
            {!readOnly && (
              <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-200 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black text-purple-950 flex items-center gap-2">
                    <Plus className="w-4 h-4 text-purple-600" />
                    <span>Ajouter une nouvelle pièce d'identité ou un justificatif</span>
                  </label>
                  <span className="text-[10px] font-bold text-purple-700 bg-white px-2 py-0.5 rounded-full border border-purple-200">
                    Scellé contradictoirement au bail
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label className="text-[10px] font-bold text-slate-600 block mb-1">
                      Type de document
                    </label>
                    <select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-purple-200 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                    >
                      {DOCUMENT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-bold text-slate-600 block mb-1">
                      Libellé / Titre de la photo (Optionnel)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder={`Ex: ${selectedType} - ${lease.tenant}`}
                        value={customLabel}
                        onChange={(e) => setCustomLabel(e.target.value)}
                        className="flex-1 px-3 py-2 rounded-xl bg-white border border-purple-200 text-xs font-bold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                      />
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        capture="environment"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                      <button
                        type="button"
                        disabled={isUploading}
                        onClick={() => fileInputRef.current?.click()}
                        className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-black shadow-md shadow-purple-600/20 flex items-center gap-1.5 transition-all cursor-pointer shrink-0 disabled:opacity-50"
                      >
                        <UploadCloud className="w-3.5 h-3.5" />
                        <span>{isUploading ? 'Téléversement...' : 'Prendre photo / Importer'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. GALERIE DES DOCUMENTS D'IDENTITÉ ANNEXÉS */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Pièces Justificatives Annexées ({docs.length})</span>
                </h4>
                <span className="text-[11px] text-slate-500">
                  Cliquez sur une image pour l'agrandir en haute définition
                </span>
              </div>

              {docs.length === 0 ? (
                <div className="p-8 rounded-3xl bg-slate-50 border border-dashed border-slate-300 text-center space-y-2">
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-slate-200 text-slate-400 flex items-center justify-center">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <h5 className="text-xs font-bold text-slate-800">Aucune photo de pièce d'identité annexée</h5>
                  <p className="text-[11px] text-slate-500 max-w-sm mx-auto">
                    Vous pouvez ajouter les photos recto/verso du CIP, de la CNI, du Passeport ou de l'Attestation IFU du locataire pour sécuriser votre contrat.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {docs.map((d) => (
                    <div
                      key={d.id}
                      className="group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      {/* Image Thumbnail with Overlay */}
                      <div
                        onClick={() => setLightboxDoc(d)}
                        className="relative aspect-4/3 bg-slate-100 overflow-hidden cursor-pointer"
                      >
                        <img
                          src={d.url}
                          alt={d.label}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white">
                          <Maximize2 className="w-5 h-5" />
                          <span className="text-xs font-bold">Agrandir</span>
                        </div>
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-lg bg-black/70 backdrop-blur-md text-[10px] font-black text-white">
                          {d.type}
                        </span>
                      </div>

                      {/* Document Details & Actions */}
                      <div className="p-3 space-y-2">
                        <div>
                          <h5 className="text-xs font-bold text-slate-900 truncate" title={d.label}>
                            {d.label}
                          </h5>
                          {d.createdAt && (
                            <span className="text-[10px] text-slate-400 block mt-0.5">
                              Enregistré le {d.createdAt}
                            </span>
                          )}
                        </div>

                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-1">
                          <button
                            type="button"
                            onClick={() => handleDownload(d)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                            title="Télécharger l'image"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span className="text-[11px]">Télécharger</span>
                          </button>

                          {!readOnly && (
                            <button
                              type="button"
                              onClick={() => handleDeleteDoc(d.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                              title="Retirer cette pièce"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* FOOTER ACTIONS */}
          <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>
                Dossier vérifié et scellé conformément aux obligations d'identification OHADA &amp; UEMOA.
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black shadow-md transition-all cursor-pointer"
            >
              Fermer la consultation
            </button>
          </div>
        </div>
      </div>

      {/* LIGHTBOX PLEIN ÉCRAN POUR AGRANDIR LA PIÈCE D'IDENTITÉ */}
      {lightboxDoc && (
        <div
          onClick={() => setLightboxDoc(null)}
          className="fixed inset-0 z-60 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 animate-in fade-in duration-150"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[88vh] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col"
          >
            <div className="p-4 bg-slate-900/95 text-white flex items-center justify-between border-b border-white/10">
              <div>
                <h4 className="text-sm font-bold">{lightboxDoc.label}</h4>
                <p className="text-[11px] text-slate-400">
                  {lightboxDoc.type} • {lease.tenant} ({lease.id})
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDownload(lightboxDoc)}
                  className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Télécharger</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxDoc(null)}
                  className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 flex items-center justify-center p-3 overflow-hidden bg-black">
              <img
                src={lightboxDoc.url}
                alt={lightboxDoc.label}
                className="max-w-full max-h-[75vh] object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
