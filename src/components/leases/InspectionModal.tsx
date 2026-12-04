'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Camera,
  UploadCloud,
  Trash2,
  ZoomIn,
  CheckCircle2,
  Calendar,
  Zap,
  Droplet,
  Key,
  FileText,
  Download,
  Plus,
  ShieldCheck,
  AlertCircle,
  Eye,
  Layers,
  Sparkles,
  Lock,
  Video,
  Film,
  Play,
  Link2,
  FileVideo,
} from 'lucide-react';
import { generateInspectionPDF } from '@/lib/export/pdf-download';
import { notifySave } from '@/lib/notifications/action-notifier';
import { InspectionVideoStorage } from '@/lib/services/inspection-video-storage';
import { InspectionService } from '@/lib/services/inspection-service';

export interface InspectionPhoto {
  id: string;
  url: string;
  label: string;
  room: string;
  timestamp: string;
}

export interface InspectionVideo {
  id: string;
  url: string;
  label: string;
  room: string;
  timestamp: string;
  sizeMb?: number;
  duration?: string;
  isExternalLink?: boolean;
}

export interface InspectionData {
  type: 'entree' | 'sortie';
  date: string;
  meterCashPower: string;
  meterWater: string;
  keysDelivered: string;
  generalState: 'neuf' | 'tres_bon' | 'bon' | 'rafraichir';
  notes: string;
  photos: InspectionPhoto[];
  videos?: InspectionVideo[];
}

interface InspectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  leaseId: string;
  propertyName: string;
  unitNumber: string;
  tenantName: string;
  inspectionData: InspectionData;
  onSave?: (data: InspectionData) => void;
  readOnly?: boolean;
}

const ROOM_OPTIONS = [
  'Vue d’ensemble / Visite complète',
  'Salon / Séjour',
  'Chambre principale',
  'Chambre 2',
  'Cuisine',
  'Salle d’eau / WC',
  'Entrée / Couloir',
  'Compteurs & Tableaux',
  'Balcon / Terrasse',
  'Autre',
];

/**
 * Compresse et redimensionne une image côté client de manière ultra-rapide
 * Réduit les photos de 10 Mo à ~200 Ko pour un affichage et un stockage instantanés sans blocage
 */
function compressImageFast(
  file: File,
  maxWidth = 1280,
  maxHeight = 1280,
  quality = 0.8
): Promise<string> {
  return new Promise((resolve) => {
    // Timeout de sécurité : si le navigateur tarde plus de 4s sur un fichier, retourner un résultat
    const timeout = setTimeout(() => {
      resolve('');
    }, 4000);

    try {
      const reader = new FileReader();
      reader.onerror = () => {
        clearTimeout(timeout);
        resolve('');
      };
      reader.onload = (event) => {
        const rawDataUrl = (event.target?.result as string) || '';
        if (!rawDataUrl) {
          clearTimeout(timeout);
          resolve('');
          return;
        }

        const img = new Image();
        img.onerror = () => {
          clearTimeout(timeout);
          resolve(rawDataUrl); // Fallback sur l'URL brute
        };
        img.onload = () => {
          clearTimeout(timeout);
          try {
            let { width, height } = img;
            if (width > maxWidth || height > maxHeight) {
              if (width > height) {
                height = Math.round((height * maxWidth) / width);
                width = maxWidth;
              } else {
                width = Math.round((width * maxHeight) / height);
                height = maxHeight;
              }
            }

            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
              resolve(rawDataUrl);
              return;
            }

            ctx.drawImage(img, 0, 0, width, height);
            const compressed = canvas.toDataURL('image/jpeg', quality);
            resolve(compressed);
          } catch (e) {
            resolve(rawDataUrl);
          }
        };
        img.src = rawDataUrl;
      };
      reader.readAsDataURL(file);
    } catch (e) {
      clearTimeout(timeout);
      resolve('');
    }
  });
}

export function InspectionModal({
  isOpen,
  onClose,
  leaseId,
  propertyName,
  unitNumber,
  tenantName,
  inspectionData: initialData,
  onSave,
  readOnly = false,
}: InspectionModalProps) {
  // Règle d'Or 36 : Dès que le contrat de bail est signé par le bailleur et contresigné par le locataire,
  // l'état des lieux est scellé pour le bailleur et le locataire (impossible d'ajouter des photos ni vidéos ni écrire)
  const isBilateralSigned = Boolean(leaseId && InspectionService.isInspectionSealed(leaseId));
  const isSealed = Boolean(readOnly || isBilateralSigned);

  const [data, setData] = useState<InspectionData>(() => ({
    ...initialData,
    photos: Array.isArray(initialData.photos) ? initialData.photos : [],
    videos: Array.isArray(initialData.videos) ? initialData.videos : [],
  }));
  const [activeTab, setActiveTab] = useState<'photos' | 'videos' | 'meters' | 'notes'>('photos');
  const [previewPhoto, setPreviewPhoto] = useState<InspectionPhoto | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isUploadingVideo, setIsUploadingVideo] = useState(false);
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const [linkUrlInput, setLinkUrlInput] = useState('');
  const [linkLabelInput, setLinkLabelInput] = useState('');
  const [linkRoomInput, setLinkRoomInput] = useState('Vue d’ensemble / Visite complète');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  // Restore video URLs from IndexedDB on mount if needed
  useEffect(() => {
    let isMounted = true;
    const restoreVideos = async () => {
      if (!data.videos || data.videos.length === 0) return;
      const updatedVideos = await Promise.all(
        data.videos.map(async (v) => {
          if (v.isExternalLink || (v.url && !v.url.startsWith('blob:'))) {
            return v;
          }
          const recovered = await InspectionVideoStorage.getVideoUrl(v.id);
          if (recovered && isMounted) {
            return { ...v, url: recovered };
          }
          return v;
        })
      );
      if (isMounted) {
        setData((prev) => ({ ...prev, videos: updatedVideos }));
      }
    };
    restoreVideos();
    return () => {
      isMounted = false;
    };
  }, []);

  if (!isOpen) return null;

  // Handle uploading local photos (multiple supported with fast client-side compression)
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isSealed) {
      notifySave("Cet état des lieux est scellé et immuable suite à la signature bilatérale du bail.", "Scellement immuable");
      return;
    }
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    setIsUploading(true);
    const files = Array.from(fileList);
    const now = new Date();
    const dateFormatted = now.toLocaleDateString('fr-FR');
    const timeFormatted = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    const timestampStr = `${dateFormatted} à ${timeFormatted}`;

    try {
      const processed = await Promise.all(
        files.map(async (file, index) => {
          try {
            const compressedUrl = await compressImageFast(file, 1280, 1280, 0.8);
            if (!compressedUrl) return null;
            return {
              id: `photo-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 6)}`,
              url: compressedUrl,
              label: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
              room: 'Salon / Séjour',
              timestamp: timestampStr,
            } as InspectionPhoto;
          } catch {
            return null;
          }
        })
      );

      const validPhotos = processed.filter((p): p is InspectionPhoto => p !== null);

      if (validPhotos.length > 0) {
        setData((prev) => ({
          ...prev,
          photos: [...prev.photos, ...validPhotos],
        }));
        notifySave(
          `${validPhotos.length} photo(s) ajoutée(s) et optimisée(s) pour l'état des lieux.`,
          'Photos importées !'
        );
      } else {
        notifySave("Impossible de lire les photos sélectionnées.", "Erreur d'importation");
      }
    } catch (err) {
      console.error('Erreur importation photos état des lieux:', err);
      notifySave("Une erreur est survenue lors de l'importation.", 'Erreur');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  // Handle local video upload
  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isSealed) {
      notifySave("Cet état des lieux est scellé et immuable suite à la signature bilatérale du bail.", "Scellement immuable");
      return;
    }
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const file = fileList[0];
    const sizeInMb = file.size / (1024 * 1024);
    if (sizeInMb > 120) {
      notifySave(
        "Le fichier vidéo dépasse 120 Mo. Veuillez sélectionner un clip plus court ou compressé.",
        "Fichier trop lourd"
      );
      return;
    }

    setIsUploadingVideo(true);
    const now = new Date();
    const dateFormatted = now.toLocaleDateString('fr-FR');
    const timeFormatted = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    const timestampStr = `${dateFormatted} à ${timeFormatted}`;
    const videoId = `video-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    try {
      const videoUrl = await InspectionVideoStorage.saveVideo(videoId, file);
      const newVideo: InspectionVideo = {
        id: videoId,
        url: videoUrl,
        label: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ') || 'Visite vidéo contradictoire',
        room: 'Vue d’ensemble / Visite complète',
        timestamp: timestampStr,
        sizeMb: parseFloat(sizeInMb.toFixed(1)),
      };

      setData((prev) => ({
        ...prev,
        videos: [newVideo, ...(prev.videos || [])],
      }));

      notifySave(
        `Vidéo (${newVideo.sizeMb} Mo) ajoutée et stockée avec succès pour l'état des lieux.`,
        'Vidéo annexée !'
      );
    } catch (err) {
      console.error('Erreur importation vidéo:', err);
      notifySave("Une erreur est survenue lors de l'importation de la vidéo.", 'Erreur');
    } finally {
      setIsUploadingVideo(false);
      if (videoInputRef.current) {
        videoInputRef.current.value = '';
      }
    }
  };

  const handleAddExternalLinkVideo = () => {
    if (isSealed) return;
    if (!linkUrlInput.trim()) return;
    const now = new Date();
    const dateFormatted = now.toLocaleDateString('fr-FR');
    const timeFormatted = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

    const newVideo: InspectionVideo = {
      id: `video-link-${Date.now()}`,
      url: linkUrlInput.trim(),
      label: linkLabelInput.trim() || 'Lien vidéo visite contradictoire',
      room: linkRoomInput,
      timestamp: `${dateFormatted} à ${timeFormatted}`,
      isExternalLink: true,
    };

    setData((prev) => ({
      ...prev,
      videos: [newVideo, ...(prev.videos || [])],
    }));

    setLinkUrlInput('');
    setLinkLabelInput('');
    setIsLinkModalOpen(false);
    notifySave("Lien vidéo externe annexé à l'état des lieux.", "Vidéo liée !");
  };

  const handleAddDemoVideo = () => {
    if (isSealed) return;
    const now = new Date();
    const dateFormatted = now.toLocaleDateString('fr-FR');
    const timeFormatted = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

    const newVideo: InspectionVideo = {
      id: `video-demo-${Date.now()}`,
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      label: 'Visite guidée générale du logement & remise des clés',
      room: 'Vue d’ensemble / Visite complète',
      timestamp: `${dateFormatted} à ${timeFormatted}`,
      sizeMb: 15.2,
      duration: '0:15',
    };

    setData((prev) => ({
      ...prev,
      videos: [newVideo, ...(prev.videos || [])],
    }));
    notifySave("Vidéo de démonstration ajoutée avec succès.", "Visite guidée ajoutée !");
  };

  const handleDeleteVideo = async (id: string) => {
    if (isSealed) return;
    await InspectionVideoStorage.deleteVideo(id);
    setData((prev) => ({
      ...prev,
      videos: (prev.videos || []).filter((v) => v.id !== id),
    }));
    notifySave("Vidéo supprimée de l'état des lieux.", "Vidéo retirée");
  };

  const handleUpdateVideo = (id: string, field: 'label' | 'room', value: string) => {
    if (isSealed) return;
    setData((prev) => ({
      ...prev,
      videos: (prev.videos || []).map((v) => (v.id === id ? { ...v, [field]: value } : v)),
    }));
  };

  // Add preset template photo if needed
  const handleAddPresetPhoto = (room: string, defaultLabel: string, presetUrl: string) => {
    if (isSealed) return;
    const now = new Date();
    const dateFormatted = now.toLocaleDateString('fr-FR');
    const timeFormatted = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

    const newPhoto: InspectionPhoto = {
      id: `photo-${Date.now()}`,
      url: presetUrl,
      label: defaultLabel,
      room,
      timestamp: `${dateFormatted} à ${timeFormatted}`,
    };

    setData((prev) => ({
      ...prev,
      photos: [newPhoto, ...prev.photos],
    }));
    notifySave(`Photo de ${room} ajoutée avec succès.`, 'Photo enregistrée !');
  };

  const handleDeletePhoto = (id: string) => {
    if (isSealed) return;
    setData((prev) => ({
      ...prev,
      photos: prev.photos.filter((p) => p.id !== id),
    }));
  };

  const handleUpdatePhoto = (id: string, field: 'label' | 'room', value: string) => {
    if (isSealed) return;
    setData((prev) => ({
      ...prev,
      photos: prev.photos.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    }));
  };

  const handleDownloadPDF = () => {
    generateInspectionPDF({
      id: leaseId || 'BAIL-OFFICIEL',
      tenantName: tenantName || 'Locataire',
      propertyName: propertyName || 'Logement',
      unit: unitNumber || 'Lot principal',
      date: data.date,
      meterCashPower: data.meterCashPower,
      meterWater: data.meterWater,
      keysDelivered: data.keysDelivered,
      generalState:
        data.generalState === 'neuf'
          ? 'Neuf / Rénovation complète'
          : data.generalState === 'tres_bon'
          ? 'Très bon état d’usage'
          : data.generalState === 'bon'
          ? 'Bon état général'
          : 'À rafraîchir',
      photosCount: data.photos.length,
      videosCount: (data.videos || []).length,
    });
    notifySave('Téléchargement du procès-verbal d’état des lieux en PDF officiel.', 'PDF Généré !');
  };

  const handleSaveAndClose = () => {
    if (isSealed) {
      onClose();
      return;
    }
    if (onSave) onSave(data);
    notifySave(
      `Procès-verbal d'état des lieux validé avec ${data.photos.length} photos horodatées annexées.`,
      'État des lieux annexé au bail !'
    );
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
        <div className="relative w-full max-w-4xl max-h-[92vh] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
          
          {/* HEADER */}
          <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30 shrink-0">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-base sm:text-lg font-black tracking-tight">
                    État des Lieux & Constat Photo
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {data.type === 'entree' ? 'État des Lieux d’Entrée' : 'État des Lieux de Sortie'}
                  </span>
                  {isSealed && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                      <Lock className="w-3 h-3 text-emerald-400" />
                      <span>Scellé & Immuable • Bail Signé & Contresigné</span>
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  {propertyName} • Lot {unitNumber} • Locataire : <span className="text-white font-bold">{tenantName || 'En cours'}</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
              title="Fermer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* NAVIGATION TABS — 4 boutons compacts visibles d'un seul coup sans défilement horizontal */}
          <div className="px-2 sm:px-5 pt-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
            <div className="grid grid-cols-4 gap-1 sm:gap-1.5 w-full sm:flex-1">
              <button
                type="button"
                onClick={() => setActiveTab('photos')}
                className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 px-1 sm:px-2.5 py-1.5 sm:py-2 rounded-t-xl text-[9.5px] sm:text-[11px] font-black leading-tight text-center transition-all cursor-pointer border-b-2 min-w-0 ${
                  activeTab === 'photos'
                    ? 'border-emerald-600 text-emerald-700 bg-white shadow-xs'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
                title="Photos & Constats Visuels"
              >
                <span className="flex items-center gap-1 shrink-0">
                  <Camera className="w-3.5 h-3.5 shrink-0" />
                  <span className="px-1.5 py-0 rounded-full text-[9px] font-black bg-emerald-100 text-emerald-800 sm:hidden">
                    {data.photos.length}
                  </span>
                </span>
                <span className="truncate max-w-full sm:hidden">Photos</span>
                <span className="hidden sm:inline truncate">Photos & Constats</span>
                <span className="hidden sm:inline px-1.5 py-0.5 rounded-full text-[9.5px] font-black bg-emerald-100 text-emerald-800 shrink-0">
                  {data.photos.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('videos')}
                className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 px-1 sm:px-2.5 py-1.5 sm:py-2 rounded-t-xl text-[9.5px] sm:text-[11px] font-black leading-tight text-center transition-all cursor-pointer border-b-2 min-w-0 ${
                  activeTab === 'videos'
                    ? 'border-emerald-600 text-emerald-700 bg-white shadow-xs'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
                title="Vidéos & Visite Guidée"
              >
                <span className="flex items-center gap-1 shrink-0">
                  <Video className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                  <span className="px-1.5 py-0 rounded-full text-[9px] font-black bg-blue-100 text-blue-800 sm:hidden">
                    {(data.videos || []).length}
                  </span>
                </span>
                <span className="truncate max-w-full sm:hidden">Vidéos</span>
                <span className="hidden sm:inline truncate">Vidéos & Visite</span>
                <span className="hidden sm:inline px-1.5 py-0.5 rounded-full text-[9.5px] font-black bg-blue-100 text-blue-800 shrink-0">
                  {(data.videos || []).length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('meters')}
                className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 px-1 sm:px-2.5 py-1.5 sm:py-2 rounded-t-xl text-[9.5px] sm:text-[11px] font-black leading-tight text-center transition-all cursor-pointer border-b-2 min-w-0 ${
                  activeTab === 'meters'
                    ? 'border-emerald-600 text-emerald-700 bg-white shadow-xs'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
                title="Relevé des Compteurs & Clés"
              >
                <Zap className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate max-w-full sm:hidden">Compteurs</span>
                <span className="hidden sm:inline truncate">Compteurs & Clés</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('notes')}
                className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 px-1 sm:px-2.5 py-1.5 sm:py-2 rounded-t-xl text-[9.5px] sm:text-[11px] font-black leading-tight text-center transition-all cursor-pointer border-b-2 min-w-0 ${
                  activeTab === 'notes'
                    ? 'border-emerald-600 text-emerald-700 bg-white shadow-xs'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
                title="Réserves & Observations"
              >
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate max-w-full sm:hidden">Réserves</span>
                <span className="hidden sm:inline truncate">Réserves & Notes</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownloadPDF}
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 mb-1 text-[10.5px] font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer shadow-xs shrink-0"
              title="Télécharger le modèle de procès-verbal"
            >
              <Download className="w-3.5 h-3.5 text-brand-600" />
              <span>PV (PDF)</span>
            </button>
          </div>

          {/* MODAL BODY */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            
            {/* TAB 1: PHOTOS & VISUAL EVIDENCE */}
            {activeTab === 'photos' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                {isSealed ? (
                  <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg border border-slate-700">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-black text-white">
                            Dossier Photographique Certifié Conforme & Scellé
                          </h3>
                          <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            Scellé Numérique Immuable
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 mt-1">
                          Ces <strong>{data.photos.length} photos contradictoires</strong> sont définitivement scellées suite à la signature bilatérale du contrat de bail. Tout ajout de photo, suppression ou modification de légende est strictement verrouillé. Cliquez sur une photo pour l'agrandir en haute définition.
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-300 px-3 py-1.5 rounded-xl bg-emerald-950/60 shrink-0 border border-emerald-500/30 flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Scellé & Immuable</span>
                    </span>
                  </div>
                ) : (
                  <>
                    {/* Upload Action Area */}
                    <div
                      onClick={() => {
                        if (!isUploading) fileInputRef.current?.click();
                      }}
                      className="p-5 rounded-3xl bg-emerald-500/5 hover:bg-emerald-500/10 border-2 border-dashed border-emerald-500/30 hover:border-emerald-500/60 flex flex-col sm:flex-row items-center justify-between gap-4 cursor-pointer transition-all"
                    >
                      <div className="flex items-center gap-4 text-center sm:text-left">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-500/20">
                          <UploadCloud className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-sm font-black text-slate-900">
                            Ajoutez des photos de l'état des lieux
                          </h3>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Importez vos photos réelles depuis votre téléphone ou ordinateur (JPG, PNG). Compression et horodatage certifié automatiques.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 w-full sm:w-auto">
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={handleFileUpload}
                          accept="image/*"
                          multiple
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            fileInputRef.current?.click();
                          }}
                          disabled={isUploading}
                          className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95 disabled:opacity-50"
                        >
                          {isUploading ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin shrink-0" />
                              <span>Importation & optimisation...</span>
                            </>
                          ) : (
                            <>
                              <Camera className="w-4 h-4" />
                              <span>+ Prendre / Ajouter des photos</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Quick Add Presets / Suggestions */}
                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                          <span>Ajout instantané de pièces types (Exemples de référence) :</span>
                        </span>
                        <span className="text-[10px] text-slate-400">Cliquez pour ajouter</span>
                      </div>
                      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                        <button
                          type="button"
                          onClick={() =>
                            handleAddPresetPhoto(
                              'Compteurs & Tableaux',
                              'Compteur électrique & Index d’entrée',
                              'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80'
                            )
                          }
                          className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 text-[11px] font-bold text-slate-700 flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer shadow-xs"
                        >
                          <Zap className="w-3.5 h-3.5 text-amber-500" />
                          <span>+ Compteur électrique</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleAddPresetPhoto(
                              'Salon / Séjour',
                              'Vue générale du salon & carrelage',
                              'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&auto=format&fit=crop&q=80'
                            )
                          }
                          className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 text-[11px] font-bold text-slate-700 flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer shadow-xs"
                        >
                          <Layers className="w-3.5 h-3.5 text-brand-500" />
                          <span>+ Salon / Séjour</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleAddPresetPhoto(
                              'Cuisine',
                              'Plan de travail, évier & robinetterie',
                              'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80'
                            )
                          }
                          className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 text-[11px] font-bold text-slate-700 flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer shadow-xs"
                        >
                          <Droplet className="w-3.5 h-3.5 text-blue-500" />
                          <span>+ Cuisine & Évier</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleAddPresetPhoto(
                              'Salle d’eau / WC',
                              'Douche sanitaire & lavabo neuf',
                              'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80'
                            )
                          }
                          className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 text-[11px] font-bold text-slate-700 flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer shadow-xs"
                        >
                          <Droplet className="w-3.5 h-3.5 text-emerald-500" />
                          <span>+ Sanitaires / Salle d’eau</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleAddPresetPhoto(
                              'Entrée / Couloir',
                              'Trousseau de clés & télécommandes remises',
                              'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=800&auto=format&fit=crop&q=80'
                            )
                          }
                          className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 text-[11px] font-bold text-slate-700 flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer shadow-xs"
                        >
                          <Key className="w-3.5 h-3.5 text-rose-500" />
                          <span>+ Remise des clés</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {/* Photos Grid */}
                {data.photos.length === 0 ? (
                  <div className="py-12 px-4 text-center rounded-3xl border border-slate-200 bg-slate-50 space-y-3">
                    <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 text-slate-400 flex items-center justify-center mx-auto shadow-xs">
                      <Camera className="w-7 h-7" />
                    </div>
                    <div className="max-w-sm mx-auto">
                      <h4 className="text-sm font-bold text-slate-800">Aucune photo enregistrée</h4>
                      <p className="text-xs text-slate-500 mt-1">
                        Prenez des photos de chaque pièce du logement (compteurs, murs, sols, sanitaires) pour garantir la conformité contradictoire.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {data.photos.map((photo) => (
                      <div
                        key={photo.id}
                        className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col group"
                      >
                        {/* Image Preview Thumbnail */}
                        <div className="relative h-44 bg-slate-900 overflow-hidden cursor-pointer">
                          <img
                            src={photo.url}
                            alt={photo.label}
                            onClick={() => setPreviewPhoto(photo)}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute top-2 left-2">
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-black bg-slate-900/80 backdrop-blur-md text-white border border-white/20">
                              {photo.room}
                            </span>
                          </div>
                          {!isSealed && (
                            <button
                              type="button"
                              onClick={() => handleDeletePhoto(photo.id)}
                              className="absolute top-2 right-2 p-1.5 rounded-lg bg-rose-600/90 hover:bg-rose-600 text-white shadow-sm transition-colors cursor-pointer"
                              title="Supprimer cette photo"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                          <div
                            onClick={() => setPreviewPhoto(photo)}
                            className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-900/70 text-white hover:bg-slate-900 transition-colors"
                            title="Agrandir la photo"
                          >
                            <ZoomIn className="w-3.5 h-3.5" />
                          </div>
                        </div>

                        {/* Card Info & Caption Editing */}
                        {isSealed ? (
                          <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                                Constat Photographique :
                              </span>
                              <p className="text-xs font-bold text-slate-800 leading-snug">
                                {photo.label}
                              </p>
                            </div>
                            <div className="flex items-center justify-between text-[10px] text-slate-500 pt-2 border-t border-slate-100">
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold">
                                {photo.room}
                              </span>
                              <span className="font-mono text-slate-500">{photo.timestamp}</span>
                            </div>
                          </div>
                        ) : (
                          <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
                            <div>
                              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                                Légende / Constat :
                              </label>
                              <input
                                type="text"
                                value={photo.label}
                                onChange={(e) => handleUpdatePhoto(photo.id, 'label', e.target.value)}
                                placeholder="Description de la photo..."
                                className="w-full px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                              />
                            </div>

                            <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-100">
                              <select
                                value={photo.room}
                                onChange={(e) => handleUpdatePhoto(photo.id, 'room', e.target.value)}
                                className="px-2 py-1 rounded-lg bg-slate-100 text-[10px] font-bold text-slate-700 border-none focus:outline-none cursor-pointer"
                              >
                                {ROOM_OPTIONS.map((r) => (
                                  <option key={r} value={r}>
                                    {r}
                                  </option>
                                ))}
                              </select>
                              <span className="font-mono text-slate-400">{photo.timestamp}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB: VIDEOS & WALKTHROUGH */}
            {activeTab === 'videos' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                {isSealed ? (
                  <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg border border-slate-700">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 border border-blue-500/30">
                        <Video className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-black text-white">
                            Dossier Vidéo Scellé & Immuable
                          </h3>
                          <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                            Preuve Vidéo Scellée
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 mt-1">
                          {(data.videos || []).length > 0 ? (
                            <>
                              <strong>{(data.videos || []).length} vidéo(s) contradictoire(s)</strong> scellée(s) lors de l'état des lieux. Tout ajout de vidéo, suppression ou modification d'intitulé est strictement verrouillé. Cliquez sur lecture pour visionner la visite.
                            </>
                          ) : (
                            "Aucun enregistrement vidéo n'a été annexé lors de l'établissement du bail."
                          )}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-blue-300 px-3 py-1.5 rounded-xl bg-blue-950/60 shrink-0 border border-blue-500/30 flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-blue-400" />
                      <span>Scellé & Immuable</span>
                    </span>
                  </div>
                ) : (
                  <>
                    {/* Video Upload & Add Options Card */}
                    <div className="p-5 rounded-3xl bg-blue-500/5 hover:bg-blue-500/10 border-2 border-dashed border-blue-500/30 hover:border-blue-500/60 flex flex-col sm:flex-row items-center justify-between gap-4 transition-all">
                      <div className="flex items-center gap-4 text-center sm:text-left">
                        <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-600/20">
                          <Video className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-sm font-black text-slate-900">
                            Ajoutez une vidéo de l'état des lieux
                          </h3>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Filmez ou importez une visite guidée en vidéo (MP4, MOV, WebM jusqu'à 120 Mo) pour un constat contradictoire incontestable.
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto shrink-0">
                        <input
                          type="file"
                          ref={videoInputRef}
                          onChange={handleVideoUpload}
                          accept="video/*"
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (!isUploadingVideo) videoInputRef.current?.click();
                          }}
                          disabled={isUploadingVideo}
                          className="w-full sm:w-auto px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95 disabled:opacity-50"
                        >
                          {isUploadingVideo ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin shrink-0" />
                              <span>Enregistrement vidéo...</span>
                            </>
                          ) : (
                            <>
                              <Film className="w-4 h-4" />
                              <span>+ Importer / Filmer vidéo</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => setIsLinkModalOpen(true)}
                          className="w-full sm:w-auto px-3.5 py-2.5 rounded-2xl bg-white border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-blue-700 text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center justify-center gap-1.5"
                        >
                          <Link2 className="w-4 h-4 text-blue-600" />
                          <span>Lien externe (Drive/Loom)</span>
                        </button>
                      </div>
                    </div>

                    {/* Quick Demo Video Suggestion */}
                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                        <span className="text-xs text-slate-600 font-medium">
                          Vous n'avez pas de vidéo sous la main ?
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleAddDemoVideo}
                        className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-blue-500 text-xs font-bold text-blue-700 hover:bg-blue-50 transition-colors cursor-pointer shadow-xs shrink-0 flex items-center gap-1.5"
                      >
                        <Play className="w-3.5 h-3.5 text-blue-600" />
                        <span>+ Ajouter vidéo de démonstration</span>
                      </button>
                    </div>
                  </>
                )}

                {/* Video List & Players */}
                {(!data.videos || data.videos.length === 0) ? (
                  <div className="p-8 rounded-3xl bg-slate-50 border border-dashed border-slate-300 text-center space-y-3">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-200 text-slate-400 flex items-center justify-center">
                      <FileVideo className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800">Aucune vidéo annexée</h4>
                      <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
                        L'annexion d'une vidéo permet de figer l'état général des pièces, la robinetterie en marche, l'allumage des luminaires et la propreté générale.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {data.videos.map((vid) => (
                      <div
                        key={vid.id}
                        className="rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col transition-all hover:shadow-md"
                      >
                        {/* Video player or external link card */}
                        <div className="relative bg-slate-950 aspect-video flex items-center justify-center overflow-hidden">
                          {vid.isExternalLink ? (
                            <div className="p-6 text-center text-white space-y-3">
                              <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                                <Link2 className="w-6 h-6" />
                              </div>
                              <div>
                                <h5 className="text-xs font-bold text-slate-200 truncate max-w-xs mx-auto">
                                  {vid.label}
                                </h5>
                                <p className="text-[10px] text-slate-400 mt-0.5 truncate max-w-xs mx-auto">
                                  {vid.url}
                                </p>
                              </div>
                              <a
                                href={vid.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black transition-colors"
                              >
                                <span>Ouvrir la vidéo</span>
                                <Play className="w-3.5 h-3.5 fill-current" />
                              </a>
                            </div>
                          ) : (
                            <video
                              src={vid.url}
                              controls
                              preload="metadata"
                              className="w-full h-full object-contain"
                            />
                          )}

                          <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md text-[10px] font-black text-white flex items-center gap-1">
                            <Film className="w-3 h-3 text-blue-400" />
                            <span>{vid.room}</span>
                          </span>

                          {vid.sizeMb && (
                            <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-lg bg-black/75 backdrop-blur-md text-[10px] font-mono text-slate-300">
                              {vid.sizeMb} Mo
                            </span>
                          )}
                        </div>

                        {/* Video Details & Meta */}
                        <div className="p-4 space-y-3 flex-1 flex flex-col justify-between bg-white">
                          <div className="space-y-2">
                            {isSealed ? (
                              <h4 className="text-xs font-bold text-slate-900">{vid.label}</h4>
                            ) : (
                              <input
                                type="text"
                                value={vid.label}
                                onChange={(e) => handleUpdateVideo(vid.id, 'label', e.target.value)}
                                placeholder="Intitulé de la vidéo..."
                                className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 focus:bg-white focus:border-blue-500 outline-none"
                              />
                            )}

                            <div className="flex items-center justify-between gap-2 text-[11px]">
                              {isSealed ? (
                                <span className="font-semibold text-slate-600">{vid.room}</span>
                              ) : (
                                <select
                                  value={vid.room}
                                  onChange={(e) => handleUpdateVideo(vid.id, 'room', e.target.value)}
                                  className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-700 outline-none cursor-pointer"
                                >
                                  {ROOM_OPTIONS.map((r) => (
                                    <option key={r} value={r}>
                                      {r}
                                    </option>
                                  ))}
                                </select>
                              )}

                              <span className="text-slate-400 text-[10px] font-mono">
                                {vid.timestamp}
                              </span>
                            </div>
                          </div>

                          {!isSealed && (
                            <div className="pt-2 border-t border-slate-100 flex items-center justify-end">
                              <button
                                type="button"
                                onClick={() => handleDeleteVideo(vid.id)}
                                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-bold"
                                title="Supprimer cette vidéo"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Supprimer</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: METERS & KEYS */}
            {activeTab === 'meters' && (
              <div className="space-y-5 animate-in fade-in duration-150">
                {isSealed && (
                  <div className="p-3.5 rounded-2xl bg-slate-900 text-white flex items-center justify-between gap-3 border border-slate-700 shadow-sm">
                    <div className="flex items-center gap-2.5">
                      <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-xs font-bold text-slate-200">
                        Index de compteurs et inventaire des clés scellés suite à la signature bilatérale du bail.
                      </span>
                    </div>
                    <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0">
                      Immuable
                    </span>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Compteur Électricité */}
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                    <label className="text-xs font-black uppercase text-slate-700 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-500" />
                      <span>Compteur Électricité (Index & Référence)</span>
                    </label>
                    <input
                      type="text"
                      readOnly={isSealed}
                      value={data.meterCashPower}
                      onChange={isSealed ? undefined : (e) => setData({ ...data, meterCashPower: e.target.value })}
                      placeholder="Ex: 1 420 kWh (Cash Power N° 041289238)"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                        isSealed
                          ? 'bg-slate-100 border-slate-200 text-slate-800 cursor-default'
                          : 'bg-slate-50 border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500'
                      }`}
                    />
                    <p className="text-[11px] text-slate-500">
                      Indiquez l’index de départ et le numéro de série du compteur (SBEE, CIE, etc.).
                    </p>
                  </div>

                  {/* Compteur Eau */}
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                    <label className="text-xs font-black uppercase text-slate-700 flex items-center gap-2">
                      <Droplet className="w-4 h-4 text-blue-500" />
                      <span>Compteur d’Eau (Index & Référence)</span>
                    </label>
                    <input
                      type="text"
                      readOnly={isSealed}
                      value={data.meterWater}
                      onChange={isSealed ? undefined : (e) => setData({ ...data, meterWater: e.target.value })}
                      placeholder="Ex: 384 m³ (SODECI / SONEB N° 99312)"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                        isSealed
                          ? 'bg-slate-100 border-slate-200 text-slate-800 cursor-default'
                          : 'bg-slate-50 border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500'
                      }`}
                    />
                    <p className="text-[11px] text-slate-500">
                      Relevé d'index volumétrique en mètres cubes le jour de la remise des clés.
                    </p>
                  </div>

                  {/* Clés remises */}
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2 sm:col-span-2">
                    <label className="text-xs font-black uppercase text-slate-700 flex items-center gap-2">
                      <Key className="w-4 h-4 text-emerald-600" />
                      <span>Inventaire des Clés, Badges & Télécommandes Remis</span>
                    </label>
                    <input
                      type="text"
                      readOnly={isSealed}
                      value={data.keysDelivered}
                      onChange={isSealed ? undefined : (e) => setData({ ...data, keysDelivered: e.target.value })}
                      placeholder="Ex: 3 clés de sûreté porte d'entrée + 1 télécommande portail + 1 badge"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                        isSealed
                          ? 'bg-slate-100 border-slate-200 text-slate-800 cursor-default'
                          : 'bg-slate-50 border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500'
                      }`}
                    />
                    <p className="text-[11px] text-slate-500">
                      Mentionnez le nombre exact de clés et accès remis au locataire signataire.
                    </p>
                  </div>
                </div>

                {/* État Général du Logement */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
                  <label className="text-xs font-black uppercase text-slate-700 block">
                    Appréciation Globale de l'État du Logement :
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      { id: 'neuf', label: 'Neuf / Rénové', color: 'emerald' },
                      { id: 'tres_bon', label: 'Très bon état', color: 'emerald' },
                      { id: 'bon', label: 'Bon état d’usage', color: 'blue' },
                      { id: 'rafraichir', label: 'À rafraîchir', color: 'amber' },
                    ].map((state) => {
                      const isSelected = data.generalState === state.id;
                      return (
                        <button
                          key={state.id}
                          type="button"
                          disabled={isSealed}
                          onClick={isSealed ? undefined : () => setData({ ...data, generalState: state.id as any })}
                          className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                            isSealed ? 'cursor-default' : 'cursor-pointer'
                          } ${
                            isSelected
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-500/20 shadow-xs'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {state.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: NOTES & RESERVES */}
            {activeTab === 'notes' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                {isSealed && (
                  <div className="p-3.5 rounded-2xl bg-slate-900 text-white flex items-center justify-between gap-3 border border-slate-700 shadow-sm">
                    <div className="flex items-center gap-2.5">
                      <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-xs font-bold text-slate-200">
                        Observations et réserves contradictoires définitivement scellées dans le bail.
                      </span>
                    </div>
                    <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0">
                      Immuable
                    </span>
                  </div>
                )}
                <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                  <label className="text-xs font-black uppercase text-slate-700 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-emerald-600" />
                    <span>Observations & Réserves Contradictoires</span>
                  </label>
                  <textarea
                    rows={6}
                    readOnly={isSealed}
                    value={data.notes}
                    onChange={isSealed ? undefined : (e) => setData({ ...data, notes: e.target.value })}
                    placeholder="Notez ici les constats particuliers (ex: micro-rayures plinthes, peinture neuve refaite le 10/11, bon fonctionnement des climatiseurs et chauffe-eau)..."
                    className={`w-full p-3.5 rounded-xl border text-xs font-medium transition-all leading-relaxed ${
                      isSealed
                        ? 'bg-slate-100 border-slate-200 text-slate-800 cursor-default'
                        : 'bg-slate-50 border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500'
                    }`}
                  />
                  <p className="text-[11px] text-slate-500">
                    Ces observations seront textuellement intégrées au procès-verbal officiel contradictoire et annexées au bail.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="font-bold block">Valeur Légale et Preuve Contradictoire OHADA & UEMOA :</span>
                    <p className="text-[11px] text-emerald-700 leading-relaxed">
                      L'état des lieux d'entrée établi en présence du bailleur et du locataire fait foi absolue de l'état du bien au moment de la remise des clés. Les photos horodatées font foi contre tout litige ultérieur lors de la restitution du dépôt de garantie.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* FOOTER ACTIONS */}
          <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>
                <strong className="text-slate-900">{data.photos.length} photo(s)</strong>
                {(data.videos || []).length > 0 && (
                  <> et <strong className="text-slate-900">{(data.videos || []).length} vidéo(s)</strong></>
                )}{' '}
                horodatée(s) prêtes à être annexées au contrat
              </span>
            </div>

            {isSealed ? (
              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleDownloadPDF}
                  className="flex-1 sm:flex-none px-4 py-2.5 rounded-2xl bg-white border border-slate-300 text-slate-800 hover:bg-slate-100 text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Download className="w-4 h-4 text-emerald-600" />
                  <span>Télécharger PV Scellé (PDF)</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 sm:flex-none px-5 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Fermer la consultation</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 sm:flex-none px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-bold transition-colors cursor-pointer"
                >
                  Annuler
                </button>

                <button
                  type="button"
                  onClick={handleSaveAndClose}
                  className="flex-1 sm:flex-none px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Enregistrer & Annexer au Bail</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL POUR AJOUTER UN LIEN VIDÉO EXTERNE */}
      {isLinkModalOpen && (
        <div className="fixed inset-0 z-70 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                  <Link2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900">
                    Lier une vidéo externe
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    YouTube, Google Drive, Loom, Vimeo ou lien direct MP4
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsLinkModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  URL / Lien web de la vidéo *
                </label>
                <input
                  type="url"
                  placeholder="https://drive.google.com/... ou https://youtu.be/..."
                  value={linkUrlInput}
                  onChange={(e) => setLinkUrlInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900 focus:bg-white focus:border-blue-500 outline-none"
                  autoFocus
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Intitulé / Titre de la vidéo
                </label>
                <input
                  type="text"
                  placeholder="Ex: Visite vidéo 360° du séjour et sanitaires"
                  value={linkLabelInput}
                  onChange={(e) => setLinkLabelInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900 focus:bg-white focus:border-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Pièce ou espace concerné
                </label>
                <select
                  value={linkRoomInput}
                  onChange={(e) => setLinkRoomInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900 focus:bg-white focus:border-blue-500 outline-none cursor-pointer"
                >
                  {ROOM_OPTIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIsLinkModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-600 transition-colors cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleAddExternalLinkVideo}
                disabled={!linkUrlInput.trim()}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-black shadow-md shadow-blue-600/20 transition-all cursor-pointer"
              >
                Annexer la vidéo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FULL-SCREEN PHOTO LIGHTBOX PREVIEW */}
      {previewPhoto && (
        <div
          onClick={() => setPreviewPhoto(null)}
          className="fixed inset-0 z-60 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 animate-in fade-in duration-200"
        >
          <div className="relative max-w-3xl max-h-[85vh] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col">
            <div className="p-4 bg-slate-900/90 text-white flex items-center justify-between border-b border-white/10">
              <div>
                <h4 className="text-sm font-bold">{previewPhoto.label}</h4>
                <p className="text-[11px] text-slate-400">
                  {previewPhoto.room} • Prise le {previewPhoto.timestamp}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewPhoto(null)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 flex items-center justify-center p-2 overflow-hidden bg-black">
              <img
                src={previewPhoto.url}
                alt={previewPhoto.label}
                className="max-w-full max-h-[70vh] object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

