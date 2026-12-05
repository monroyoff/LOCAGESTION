# 🏛️ LOCAGESTION — Guide d'Architecture & Manuel Maître du Projet

> **Fichier de référence technique et fonctionnelle universelle pour les développeurs et modèles d'Intelligence Artificielle.**  
> Ce document synthétise l'intégralité de la vision, des fonctionnalités, des règles métier, de la stack technique, de la structure des fichiers et des directives d'ingénierie régissant **LOCAGESTION**.

---

## 📌 Sommaire
1. [Vision & Présentation Générale](#1-vision--présentation-générale)
2. [Modèle Multi-Espaces & Rôles (3 Espaces Étanches)](#2-modèle-multi-espaces--rôles-3-espaces-étanches)
3. [Moteur Juridique & Monétaire Multi-Pays (UEMOA / CEMAC / Diaspora)](#3-moteur-juridique--monétaire-multi-pays-uemoa--cemac--diaspora)
4. [Fonctionnalités Détaillées par Module](#4-fonctionnalités-détaillées-par-module)
5. [Parcours d'Authentification & Onboarding Conversationnel](#5-parcours-dauthentification--onboarding-conversationnel)
6. [Moteur de Documents Officiels & PDF Haute Fidélité](#6-moteur-de-documents-officiels--pdf-haute-fidélité)
7. [Sécurité, RLS & Multi-Tenancy (Supabase / PostgreSQL)](#7-sécurité-rls--multi-tenancy-supabase--postgresql)
8. [Cartographie Complète de la Structure des Fichiers](#8-cartographie-complète-de-la-structure-des-fichiers)
9. [Technologies & Dépendances](#9-technologies--dépendances)
10. [Design System & Principes UI/UX](#10-design-system--principes-uiux)
11. [Instructions Strictes & Règles d'Or pour les Futurs Modèles IA](#11-instructions-strictes--règles-dor-pour-les-futurs-modèles-ia)
12. [Règles de Sécurité Strictes & Modération IA Automatique](#12-règles-de-sécurité-strictes--modération-ia-automatique)
13. [Règle d'Or d'Intégrité Absolue des Comptes & Scellement Immuable](#13-règle-dor-dintégrité-absolue-des-comptes--scellement-immuable)
14. [Parcours d'Invitation, Vérification Email & Passeport Solvabilité](#14-parcours-dinvitation-vérification-email--passeport-solvabilité)
15. [Règle d'Exécution Immédiate & Déploiement Instantané Universel (Web, Mobile & Appli)](#15-règle-dexécution-immédiate--déploiement-instantané-universel-web-mobile--appli)
16. [Certification TWA Android, Google Play Store & Digital Asset Links](#16-certification-twa-android-google-play-store--digital-asset-links)
17. [Pérennité du Catalogue d'Annonces & Restitution Multi-Baux Intégrale](#17-pérennité-du-catalogue-dannonces--restitution-multi-baux-intégrale)
18. [Règle d'Or d'Élimination à 100 % des Fuites de Bande Passante & Protection du Quota Vercel](#18-règle-dor-délimination-à-100--des-fuites-de-bande-passante--protection-du-quota-vercel)
19. [Règle d'Or Anti-Contournement de la Formule Sérénité & Cloisonnement Espèces / Mobile Money](#19-règle-dor-anti-contournement-de-la-formule-sérénité--cloisonnement-espèces--mobile-money)
20. [Règle d'Or de Gratuité Intégrale pour Locataires & Démarcheurs et Exclusivité des Formules aux Bailleurs](#20-règle-dor-de-gratuité-intégrale-pour-locataires--démarcheurs-et-exclusivité-des-formules-aux-bailleurs)
21. [Règle d'Or de Transmission Instantanée & Zéro Perte des Signalements de Pannes & Incidents Locatifs](#21-règle-dor-de-transmission-instantanée--zéro-perte-des-signalements-de-pannes--incidents-locatifs)
22. [Règle d'Or de Notification & Badge Instantanés lors de la Contresignature des Baux](#22-règle-dor-de-notification--badge-instantanés-lors-de-la-contresignature-des-baux)
23. [Règle d'Or de Gestion de l'Historique des Baux & Déplacement Automatique des Contrats Résiliés ou Supprimés](#23-règle-dor-de-gestion-de-lhistorique-des-baux--déplacement-automatique-des-contrats-résiliés-ou-supprimés)
24. [Règle d'Or de Fonctionnement Universel de la Cloche de Notification & Signal Sonore Instantané sur Toute la Plateforme](#24-règle-dor-de-fonctionnement-universel-de-la-cloche-de-notification--signal-sonore-instantané-sur-toute-la-plateforme)
25. [Règle d'Or d'Intégrité Absolue des Montants de Loyer & Exclusion Stricte du Mode Test pour les Locataires](#25-règle-dor-dintégrité-absolue-des-montants-de-loyer--exclusion-stricte-du-mode-test-pour-les-locataires)
26. [Règle d'Or de Sélection Exhaustive Multi-Pays & Multi-Villes dans la Création de Baux](#26-règle-dor-de-sélection-exhaustive-multi-pays--multi-villes-dans-la-création-de-baux)
27. [Règle d'Or d'Intégration Vidéo dans les États des Lieux (EDL Contradictoire)](#27-règle-dor-dintégration-vidéo-dans-les-états-des-lieux-edl-contradictoire)
28. [Règle d'Or de Numérisation & Consultation Pérenne des Pièces d'Identité du Locataire](#28-règle-dor-de-numérisation--consultation-pérenne-des-pièces-didentité-du-locataire)
29. [Règle d'Or d'Intégrité Complète du Bailleur & Mentions Légales dans les Contrats de Bail](#29-règle-dor-dintégrité-complète-du-bailleur--mentions-légales-dans-les-contrats-de-bail)
30. [Règle d'Or de Transparence Financière Intégrale des Contrats de Bail](#30-règle-dor-de-transparence-financière-intégrale-des-contrats-de-bail)
31. [Règle d'Or d'Ergonomie Mobile & Élimination des Bruits Sonores Intempestifs sur le Dashboard](#31-règle-dor-dergonomie-mobile--élimination-des-bruits-sonores-intempestifs-sur-le-dashboard)
32. [Règle d'Or de Fidélité Géographique Absolue & Prohibition Stricte des Localisations Fictives ou Forcées](#32-règle-dor-de-fidélité-géographique-absolue--prohibition-stricte-des-localisations-fictives-ou-forcées)
33. [Règle d'Or d'Affichage Intégral du Contact d'Urgence du Preneur dans les Contrats de Bail](#33-règle-dor-daffichage-intégral-du-contact-durgence-du-preneur-dans-les-contrats-de-bail)
34. [Règle d'Or de Conformité Juridique Républicaine du Bail Béninois (Loi n° 2022-30 & Arrêté du 22 juin 2022)](#34-règle-dor-de-conformité-juridique-républicaine-du-bail-béninois-loi-n-2022-30--arrêté-du-22-juin-2022)
35. [Règle d'Or d'Exclusivité des Règlements Mobile Money & Suppression Stricte du Virement Bancaire dans les Contrats de Bail](#35-règle-dor-dexclusivité-des-règlements-mobile-money--suppression-stricte-du-virement-bancaire-dans-les-contrats-de-bail)
36. [Règle d'Or de Scellement Immuable des États des Lieux lors de la Signature Bilatérale du Bail](#36-règle-dor-de-scellement-immuable-des-états-des-lieux-lors-de-la-signature-bilatérale-du-bail)
37. [Règle d'Or de Signalétique Universelle des Notifications & Badges Dynamiques sur la Cloche et le Menu Principal (Web, Mobile & App)](#37-règle-dor-de-signalétique-universelle-des-notifications--badges-dynamiques-sur-la-cloche-et-le-menu-principal-web-mobile--app)
38. [Règle d'Or du Modèle Architectural Universel & Structure Standardisée des Contrats de Bail (Inspiré de BAIL-2026-762)](#38-règle-dor-du-modèle-architectural-universel--structure-standardisée-des-contrats-de-bail-inspiré-de-bail-2026-762)
39. [Règle d'Or d'Unicité Absolue des Fiches Locataires, Déduplication Stricte & Gestion Multi-Baux dans le Répertoire Bailleurs](#39-règle-dor-dunicité-absolue-des-fiches-locataires-déduplication-stricte--gestion-multi-baux-dans-le-répertoire-bailleurs)
40. [Règle d'Or du Capital Confiance Initial (100/100), Échéance Loyer J+1 le 5 & Barème des Paliers de Solvabilité](#40-règle-dor-du-capital-confiance-initial-100100-échéance-loyer-j1-le-5--barème-des-paliers-de-solvabilité)
41. [Règle d'Or des Notifications Push sur Écran de Verrouillage & Service Worker Mobile (Android, iOS & TWA)](#41-règle-dor-des-notifications-push-sur-écran-de-verrouillage--service-worker-mobile-android-ios--twa)
42. [Règle d'Or de Visibilité Absolue et Accès Immédiat Mobile à la Contresignature des Baux (Web Mobile & Smartphone)](#42-règle-dor-de-visibilité-absolue-et-accès-immédiat-mobile-à-la-contresignature-des-baux-web-mobile--smartphone)
43. [Règle d'Or d'Intégrité des Modes de Règlement (Exclusion Stricte de la Mention FedaPay pour les Encaissements Manuels) & Mention Obligatoire de l'Adresse du Bien Valant Justificatif de Domicile sur les Quittances](#43-règle-dor-dintégrité-des-modes-de-règlement-exclusion-stricte-de-la-mention-fedapay-pour-les-encaissements-manuels--mention-obligatoire-de-ladresse-du-bien-valant-justificatif-de-domicile-sur-les-quittances)
44. [Règle d'Or d'Unicité Stricte des Quittances de Loyer, Déduplication Absolue & Élimination des Faux Numéros](#44-règle-dor-dunicité-stricte-des-quittances-de-loyer-déduplication-absolue--élimination-des-faux-numéros)
45. [Règle d'Or de Mise à Jour d'Identifiant de Connexion, Scellement d'Email & Préservation Absolue du Matricule (Cas LOCA-MAT-BJ-38300 / Olouwatoyin Richard ODJE)](#45-règle-dor-de-mise-à-jour-didentifiant-de-connexion-scellement-demail--préservation-absolue-du-matricule-cas-loca-mat-bj-38300--olouwatoyin-richard-odje)
46. [Règle d'Or de Synchronisation Instantanée Mobile, Interdiction Absolue des Données Fictives & Ergonomie Mobile First](#46-règle-dor-de-synchronisation-instantanée-mobile-interdiction-absolue-des-données-fictives--ergonomie-mobile-first)
47. [Règle d'Or d'Association Visible des Quittances & Consultation Directe sur Mobile (Web, Android & TWA)](#47-règle-dor-dassociation-visible-des-quittances--consultation-directe-sur-mobile-web-android--twa)
48. [Règle d'Or de Sécurité Serveur, Zéro Secret en Dur, Protection Anti-Backdoor & En-têtes HTTP](#48-règle-dor-de-sécurité-serveur-zéro-secret-en-dur-protection-anti-backdoor--en-têtes-http)
49. [Règle d'Or d'Intégrité Financière FedaPay, Anti-Rejeu Serveur, Verrou Sérénité & Scellement EDL Entrée / Sortie](#49-règle-dor-dintégrité-financière-fedapay-anti-rejeu-serveur-verrou-sérénité--scellement-edl-entrée--sortie)
50. [Règle d'Or d'Expérience Nouvel Appareil, Accès Public `/listings` & `/download`, SEO & Anti-Fuite Bande Passante](#50-règle-dor-dexpérience-nouvel-appareil-accès-public-listings--download-seo--anti-fuite-bande-passante)
51. [Règle d'Or de Conformité Mobile Android TWA / iOS PWA & Google Play Store](#51-règle-dor-de-conformité-mobile-android-twa--ios-pwa--google-play-store)
52. [Règle d'Or de Persistance Cloud Supabase Dédiée, Stockage Médias Privé & Zéro Split-Brain Vercel](#52-règle-dor-de-persistance-cloud-supabase-dédiée-stockage-médias-privé--zéro-split-brain-vercel)
53. [Règle d'Or d'Affichage Premier Plan Universel du Panneau de Notifications (`React Portal` `z-[9999]`)](#53-règle-dor-daffichage-premier-plan-universel-du-panneau-de-notifications-react-portal-z-9999)
54. [Règle d'Or de Priorité d'Affichage & Sélection par Défaut « Saisie directe » dans la Création de Bail](#54-règle-dor-de-priorité-daffichage--sélection-par-défaut--saisie-directe--dans-la-création-de-bail)
55. [Règle d'Or d'Ergonomie Compacte des 4 Onglets d'État des Lieux sans Défilement (`grid-cols-4`)](#55-règle-dor-dergonomie-compacte-des-4-onglets-détat-des-lieux-sans-défilement-grid-cols-4)
56. [Règle d'Or de Protection Progressive des Données Personnelles : Masquage en 3 Niveaux du Téléphone Locataire jusqu'à Contresignature](#56-règle-dor-de-protection-progressive-des-données-personnelles--masquage-en-3-niveaux-du-téléphone-locataire-jusquà-contresignature)
57. [Règle d'Or de la Formule « Bail de 12 mois ou 6 mois » sans Double Comptage (Création de Bail & Portail Locataire)](#57-règle-dor-de-la-formule--bail-de-12-mois-ou-6-mois--sans-double-comptage-création-de-bail--portail-locataire)
58. [Règle d'Or de Remontée Automatique en Haut d'Étape dans l'Édition de Contrat (`/leases/new`)](#58-règle-dor-de-remontée-automatique-en-haut-détape-dans-lédition-de-contrat-leasesnew)
59. [Règle d'Or Anti-Flash du Badge de Formule & Zéro Affichage `undefinedj`](#59-règle-dor-anti-flash-du-badge-de-formule--zéro-affichage-undefinedj)
60. [Règle d'Or du Vrai QR Code Officiel Scannable (ISO 18004) sur les Quittances & Vérification Publique](#60-règle-dor-du-vrai-qr-code-officiel-scannable-iso-18004-sur-les-quittances--vérification-publique)
61. [Règle d'Or de Capture Mobile EDL (Choix Explicite Caméra / Galerie) & Interdiction des Exemples Fictifs](#61-règle-dor-de-capture-mobile-edl-choix-explicite-caméra--galerie--interdiction-des-exemples-fictifs)
62. [Règle d'Or de Fiabilité & Transparence des Notifications Email & SMS de Transmission de Bail](#62-règle-dor-de-fiabilité--transparence-des-notifications-email--sms-de-transmission-de-bail)
63. [Règle d'Or de la Formule « Bail » (6 mois / 12 mois) dans la Publication & l'Édition d'Annonces Tous Espaces](#63-règle-dor-de-la-formule--bail--6-mois--12-mois-dans-la-publication--lédition-dannonces-tous-espaces)
64. [Règle d'Or Anti-FOUT & Sous-Ensemble Optimisé `Material Symbols Outlined` (Zéro Ligatures Anglaises Brutes sur la Landing Page)](#64-règle-dor-anti-fout--sous-ensemble-optimisé-material-symbols-outlined-zéro-ligatures-anglaises-brutes-sur-la-landing-page)
65. [Règle d'Or du Libellé Français « Accéder à mon compte » sur la Landing Page](#65-règle-dor-du-libellé-français--accéder-à-mon-compte--sur-la-landing-page)

---

## 1. Vision & Présentation Générale

**LOCAGESTION** (accessible sur **https://locagestion.site**) est la première plateforme PropTech SaaS d'Afrique francophone dédiée à la gestion locative intégrale, à la sécurisation des baux d'habitation et commerciaux, et à l'intermédiation immobilière de confiance. Projet strictement autonome et indépendant.

### Problématiques résolues en Afrique francophone (UEMOA & CEMAC) :
- **Absence d'écrits et d'actes juridiques certifiés :** La majorité des baux étaient conclus verbalement ou sur des brouillons fragiles. LOCAGESTION génère des contrats de baux électroniques conformes aux codes civils nationaux et à l'Acte Uniforme OHADA portant sur le Droit Commercial Général.
- **Délivrance complexe de quittances légales :** Émission instantanée de quittances de loyer numériques et téléchargeables en PDF A4 vectoriel avec QR Code de certification scellé (vérifiable par banques, ambassades et administrations).
- **Régulation des cautions et avances :** Respect automatisé des plafonds légaux par pays (ex: maximum 3 mois au Bénin selon la Loi 2018-12, 2 mois de caution + 2 mois d'avance en Côte d'Ivoire selon la Loi 2019-576).
- **Paiements fragmentés :** Prise en charge native du Franc CFA (XOF / XAF) et intégration de l'écosystème Mobile Money (Wave, MTN Mobile Money, Moov Money, Orange Money, Airtel Money) en plus des virements bancaires et règlements en espèces.
- **Inclusion de la Diaspora :** Permet à un ressortissant ou investisseur expatrié (France, Canada, Belgique, USA, etc.) de piloter ses biens ou de trouver un logement en Afrique avec géolocalisation intelligente et rattachement au pays de projet.

---

## 2. Modèle Multi-Espaces & Rôles (3 Espaces Étanches)

L'architecture applicative repose sur **3 espaces strictement cloisonnés** définis dans le type `UserSpace = 'bailleur' | 'locataire' | 'demarcheur'`.

```
                        ┌─────────────────────────────────────┐
                        │      LOCAGESTION ROUTING ROOT       │
                        └──────────────────┬──────────────────┘
                                           │
         ┌─────────────────────────────────┼─────────────────────────────────┐
         ▼                                 ▼                                 ▼
┌─────────────────┐               ┌─────────────────┐               ┌─────────────────┐
│ ESPACE BAILLEUR │               │ ESPACE RÉSIDENT │               │  DÉMARCHEUR /   │
│   (PROPRIÉTAIRE)│               │   (LOCATAIRE)   │               │   ANNONCES      │
├─────────────────┤               ├─────────────────┤               ├─────────────────┤
│ Route : /dashboard│             │ Route : /portal │               │ Route : /listings│
│ - Dashboard KPIs│               │ - Quittances    │               │ - Feed annonces │
│ - Propriétés    │               │ - Paiements     │               │ - Mes pubs (CRUD)│
│ - Baux & Tenants│               │ - Incidents     │               │ - Visites       │
│ - Relances/Mises│               │ - Messagerie    │               │ - IFU requis    │
│ - Incidents     │               │ - Départ/Préavis│               │   requis        │
└─────────────────┘               └─────────────────┘               └─────────────────┘
```

### 1. Espace Bailleur (`role: 'bailleur'`)
- **Point d'entrée :** `/dashboard` (Tableau de bord). La route racine `/` étant la vitrine Landing Page publique.
- **Menu Sidebar dédié :** Dashboard, Propriétés (`/properties`), Baux (`/leases`), Locataires (`/tenants`), Paiements (`/payments`), Relances & Mises en demeure (`/reminders`), Incidents & Travaux (`/incidents`), Messagerie (`/messages`).
- **Isolation :** Les boutons *"Publier une annonce"* et *"Mes publications"* ont été retirés de la barre latérale du bailleur afin de garder un espace de gestion administrative épuré (ils restent naturellement accessibles depuis la page Annonces).
- **Pouvoirs :** Création et validation des baux, émission de quittances certifiées, suivi des impayés, génération de lettres de préavis d'expulsion huissier/tribunal.

### 2. Espace Résident / Locataire (`role: 'locataire'`)
- **Point d'entrée :** `/portal`.
- **Fonctionnalités :**
  - Téléchargement des quittances mensuelles certifiées (PDF avec QR code scellé).
  - Déclaration et paiement de loyer par Mobile Money ou virement.
  - Signalement d'incidents domestiques (plomberie, serrurerie, électricité) avec photo et degré d'urgence.
  - Signature électronique du contrat de bail.
  - Préavis de départ avec suivi de la restitution du dépôt de garantie sous 30 jours.
  - Discussion directe avec son bailleur dans `/messages`.
  - **Passeport Solvabilité Fonctionnel :** Score déterministe démarrant obligatoirement à 100/100 en VERT vif pour tout nouveau compte locataire créé. Évolution et dégradation selon les 4 paliers officiels (Vert 85-100, Bleu 70-84, Orange 50-69, Rouge 0-49) selon la ponctualité des règlements à l'échéance du 5 de chaque mois.
  - **Espace États des Lieux Multi-Contrats :** Prise en compte intégrale de la pluralité des contrats de bail (un locataire peut avoir souscrit plusieurs baux : ex: habitation + local commercial/magasin). Onglet dédié `États des Lieux` (`/portal?tab=edl`), sous-onglet dédié dans `Mon Bail & Contrat`, et sélecteur de contrat dans le dashboard d'accueil permettant d'isoler ou de cumuler les procès-verbaux, relevés contradictoires (Cash Power, eau), remise des clés, téléchargements PDF et galeries de clichés horodatés propres à chaque contrat.

### 3. Espace Démarcheur / Agent Immobilier (`role: 'demarcheur'`)
- **Point d'entrée :** `/listings`.
- **Règles métier fondamentales :**
  - **NUMÉRO IFU EXIGÉ :** Les démarcheurs et agents immobiliers doivent renseigner leur Numéro d'Identifiant Fiscal Unique (IFU) pour la traçabilité légale, la validation de leurs mandats et la protection de leurs honoraires.
  - **Console "Mes publications" :** Vue dédiée filtrable pour piloter ses mandats : **Modifier** l'annonce, **Mettre en pause** (masquage public immédiat), **Réactiver** ou **Supprimer**.
  - **Publication d'annonces optimisée Afrique :** Prise en compte des spécificités locales (repères géographiques, type de compteur d'eau/courant Cash Power, gardiennage, forage).

---

## 3. Moteur Juridique & Monétaire Multi-Pays (UEMOA / CEMAC / Diaspora)

Le fichier `src/lib/legal/country-tenancy-law.ts` constitue le moteur de conformité juridique de l'application pour les 14 pays membres :

### Zone UEMOA (Union Économique et Monétaire Ouest Africaine) — Monnaie : Franc CFA (XOF)
- **Bénin (BJ) :** Arrêté n° 0120/MCVDD/DC/SGM/DGHC/DCLR/SLR/SA du 22 juin 2022 instituant le contrat type de bail d'habitation, complété par la Loi n° 2022-30 du 20 décembre 2022 fixant le régime juridique du bail à usage d'habitation. Caution plafonnée à 3 mois, avance plafonnée à 3 mois. Restitution sous 30 jours. Juridiction : Tribunal de Première Instance de Première Classe de Cotonou (ou tribunal territorialement compétent). Mentions fiscales DGI / ANDF.
- **Côte d’Ivoire (CI) :** Loi n° 2019-576 du 26 juin 2019. Caution plafonnée à 2 mois, avance plafonnée à 2 mois. Juridiction : Tribunal de Commerce / Première Instance d'Abidjan.
- **Sénégal (SN) :** Loi n° 81-52 (Code des obligations civiles et commerciales) & Décrets sur la régulation des loyers. Caution max 2 mois. Juridiction : Tribunal d'Instance de Dakar.
- **Togo (TG) :** Décret n° 2022-034/PR sur le plafonnement des cautions (max 3 mois).
- **Burkina Faso (BF), Mali (ML), Niger (NE), Guinée-Bissau (GW) :** Régimes contractuels conformes aux codes civils nationaux et directives régionales UEMOA.

### Zone CEMAC (Communauté Économique et Monétaire de l'Afrique Centrale) — Monnaie : Franc CFA (XAF)
- **Cameroun (CM) :** Loi régissant les baux d'habitation et commerciaux. Juridiction : TPI de Douala / Yaoundé.
- **Gabon (GA) :** Loi n° 15/88 fixant le régime des loyers. Juridiction : Libreville.
- **Congo (CG), Centrafrique (CF), Tchad (TD), Guinée Équatoriale (GQ).

### Gestion de la Diaspora & Investisseurs Internationaux
- **Lieu de naissance :** Libre et mondial (ex: né à Paris, Lyon, Montréal, Bruxelles, Cotonou ou Abidjan).
- **Lieu de résidence :** Détecté par géolocalisation ou sélection manuelle. Si l'utilisateur réside hors UEMOA/CEMAC (ex: France), le système exige la saisie du **Pays du projet immobilier** (qui doit impérativement faire partie des 14 pays UEMOA/CEMAC).
- **Juridiction applicable :** C'est toujours la situation géographique de l'immeuble qui dicte la loi applicable, la compétence judiciaire et la monnaie du bail.

---

## 4. Fonctionnalités Détaillées par Module

### 📊 1. Dashboard & Analytique Financière (`/`)
- KPI temps réel : Loyers encaissés, Dépenses totales, Loyer moyen, Revenu net, Taux d'occupation global.
- Camembert analytique de recouvrement : À jour (vert), Partiel (ambre), En retard (rose/rouge).
- Alertes de paiement et actions rapides (Enregistrer un loyer, Créer un bail, Relance WhatsApp).

### 🏢 2. Propriétés & Lots (`/properties`)
- Gestion d'immeubles, villas, résidences, appartements, boutiques et bureaux.
- Fiche détaillée de la propriété : localisation, loyer moyen, historique des occupants, charges communes.
- Modal de création de propriété avec répartition par lot.
- **Compteur & Isolation Étanche du Patrimoine :** Le badge de comptage du patrimoine (`X Résidences`) et la liste affichée reflètent **exclusivement** les biens propres du bailleur authentifié (`userProperties.length`). Le compteur global de l'ensemble de la plateforme est strictement réservé au bandeau Super-Admin, empêchant toute fuite de volumétrie globale (ex: 6 résidences de test) dans l'en-tête d'un utilisateur individuel.

### 📝 3. Gestion des Baux (`/leases`)
- Génération de contrat de bail juridique avec clauses spécifiques selon le pays du bien.
- Signature électronique bilatérale horodatée (Bailleur & Locataire) avec empreinte cryptographique SHA-256.
- États des lieux d'entrée et de sortie contradictoires (`/leases` via `InspectionModal`).
- Transmission dématérialisée du bail par WhatsApp ou Email.
- **Champ permanent Référence d'annonce :** Présence systématique d'un champ dédié permettant d'insérer la référence d'une annonce (ex: `A-BJ-17635`) quel que soit le mode de rédaction du bail (conclusion issue d'une annonce ou directe).
- **Dépublication & Retrait Automatique d'Internet :** Dès lors qu'une référence d'annonce est liée à un contrat et que ce dernier est contresigné par le locataire, l'annonce est immédiatement et automatiquement retirée de la diffusion en ligne (`/listings`) avec motif d'attribution et notification horodatée.

### 👥 4. Gestion des Locataires (`/tenants`)
- Fiches locataires complètes avec scoring de fiabilité (Excellent, Fiable, À surveiller, À risque).
- Suivi du loyer, date d'entrée, coordonnées téléphoniques directes et statut de paiement.
- **Moteur de Recherche Multi-Critères :** Filtrage instantané et souple par **Matricule officiel** (ex: `LOCA-MAT-BJ-17635`, `17635`), **Référence de bail** (ex: `BAIL-2026-421`, `421`), **Référence d'annonce** (ex: `A-BJ-17635`, `17635`), **Nom & Prénom** (dans l'ordre direct ou inversé), **Lieu géographique** (quartier, ville, pays, repère local, adresse), désignation du bien et contacts.

### 💳 5. Paiements & Quittances Numériques (`/payments`)
- Suivi des flux financiers par canal : Wave, MTN Mobile Money, Moov Money, Orange Money, Virement, Espèces.
- Vérification et scellement des preuves de paiement (reçus de transfert).
- Téléchargement et envoi de la Quittance Officielle PDF avec QR Code.

### 🚨 6. Relances & Procédures de Recouvrement (`/reminders`)
- Matrice de relance graduelle :
  1. Relance courtoise J+3 (WhatsApp / SMS / Email).
  2. Avertissement formel J+7.
  3. Mise en demeure formelle avant poursuites judiciaires (J+15) avec visa de la loi nationale applicable.
  4. Préavis légal de résiliation de bail pour défaut de paiement.

### 🛠️ 7. Maintenance & Incidents Locatifs (`/incidents`)
- **Accès partagé et adapté Bailleur & Locataire :** La route `/incidents` est accessible à la fois aux Bailleurs et aux Locataires (elle est strictement inaccessible aux Démarcheurs).
  - **Vue Bailleur :** Suivi des déclarations des locataires (fuites d'eau, pannes électriques, climatisation, fissures), assignation d'artisans certifiés locaux, devis, suivi des dépenses engagées et clôture contradictoire.
  - **Vue Locataire (Assistance Technique Résident) :** Signalement de nouvelles pannes avec photos justificatives, degré d'urgence, suivi en temps réel du traitement (En attente, Pris en charge, Résolu) et mise en relation directe par WhatsApp/appel avec l'artisan mandaté par le bailleur.
- **Règle d'Or de Notification & Transmission Instantanée au Bailleur :** Dès soumission d'une panne par un locataire (depuis `/portal` ou `/incidents`), le système résout automatiquement le bail actif, lie formellement le bailleur (`landlordId`, `landlordEmail`, `landlordPhone`, `leaseId`) et délivre instantanément :
  1. Une notification push locale & serveur dans la **Cloche de notifications du bailleur** (`LeaseService.addLandlordNotification`).
  2. Un badge d'alerte numérique dynamique dans le **Menu Principal (Sidebar)** sur l'onglet *Pannes & Interventions* (`badgeCount: pendingIncidents`).
  3. Une diffusion temps réel multi-onglets et multi-appareils via `BroadcastChannel('locagestion_realtime')`, `localStorage` storage events et `/api/sync`.
  4. L'interdiction formelle de perdre ou filtrer une notification de panne tant qu'elle n'est pas traitée ou résolue par le bailleur.

### 🌐 8. Portail Annonces & Visites (`/listings`)
- Moteur de recherche multi-critères : Référence d'annonce (`A-BJ-17635`), Pays, Ville, Quartier, Repère local, Type de bien, Budget max en FCFA, Nombre de chambres.
- Filtre rapide **« 7 derniers jours »** et tri **« Plus récents d'abord »**.
- Référence unique certifiée par annonce : format distinctif, court et pro `A-<PAYS>-<NUMERO>` (ex: `A-BJ-17635`), intégrant les initiales officielles du pays du bien.
- Calcul de proximité GPS en kilomètres entre le visiteur et le logement.
- Prise de rendez-vous de visite en direct.
- Espace **"Mes publications"** avec gestion de cycle de vie (Modifier, Mettre en pause, Supprimer, Booster).
- **Moteur de Promotion & Mise en Avant Immédiate (3 Packs de Boost Mobile Money) :**
  Tout utilisateur publiant un bien (Bailleur, Démarcheur ou Locataire) peut mettre en avant son annonce via FedaPay Live (Wave, MTN Mobile Money, Moov Flooz, Orange Money, Carte Bancaire) :
  1. **⚡ Flash Week-End (3 jours) — 1 000 FCFA :** Badge `⭐ En Vedette`, épinglé en tête des résultats le vendredi, samedi et dimanche pour les démarches et visites groupées du samedi.
  2. **🔥 Boost Flash (7 jours) — 2 500 FCFA :** Badge `🔥 Sponsorisé`, épinglage permanent en haut de page pendant 7 jours, cadre lumineux doré et x3 demandes directes WhatsApp.
  3. **👑 Boost Élite (14 jours) — 4 500 FCFA (« Le plus populaire ») :** Badge `👑 Coup de Cœur`, top position absolue garantie sur `/listings` et `/accueil`, notification prioritaire aux locataires solvables 100/100 de la zone.
  - Déclenchement instantané : redirection directe sans attendre vers le guichet sécurisé Mobile Money FedaPay Live.
  - **Vérification Stricte Côté Serveur & Anti-Fraude :** Aucune annonce ne peut être boostée sur la simple foi des paramètres d'URL (interdiction formelle de hardcoder `status=approved` dans le `callback_url`). Au retour du guichet FedaPay, l'application effectue obligatoirement une interrogation de l'API officielle FedaPay (`action: 'verify'`). En cas d'annulation ou d'abandon sur le guichet, aucun boost n'est accordé et toute tentative non finalisée est immédiatement révoquée.
  - Scellement automatique : dépublication et fin de mise en avant immédiate dès conclusion et signature du bail.

### 💬 9. Messagerie Directe & Notifications (`/messages`, Cloche Header)
- Chat bidirectionnel temps réel entre Bailleur, Locataire et Démarcheur.
- Mini-carte de contexte intégrée dans le header : avatar du contact, statut en ligne, vignette du logement concerné, prix du loyer en FCFA.
- Header mobile-responsive ultra-optimisé (aucun chevauchement d'éléments).
- **Isolation Stricte Multi-Tenants des Conversations (`ConversationService`) :** Les discussions et messages directs sont filtrés avec une étanchéité absolue (`isUserConversationParticipant`). Un utilisateur (démarcheur, locataire ou bailleur) ne peut accéder, compter ou visualiser QUE les conversations dont il est explicitement participant (soit l'Auteur/Mandataire ayant publié l'annonce, soit le Visiteur/Candidat/Locataire ayant sollicité le bien). Aucun démarcheur ou bailleur tiers ne peut voir les échanges d'autres utilisateurs. Seul le Super-Admin dispose de droits de supervision.
- **Horodatage Précis & Résolu des Notifications :** Les notifications de la cloche (bailleurs et locataires) n'affichent plus de mention figée « À l'instant ». Elles enregistrent un horodatage ISO `createdAt` et une heure `time` (HH:mm) réels. Le formateur `formatNotificationTime` calcule dynamiquement :
  - Moins de 2 min : `À l’instant (HH:mm)`
  - Moins d'une heure : `Il y a X min (HH:mm)`
  - Aujourd'hui : `Aujourd’hui à HH:mm`
  - Hier : `Hier à HH:mm`
  - Antérieur : `JJ/MM à HH:mm`
  Une migration automatique rétrocompatible rétablit l'heure exacte des anciennes notifications stockées localement à partir de leur ID ou horodatage d'origine.
- **Tri Chronologique Décroissant Universel (Plus récent au sommet) :** Dans tous les espaces (Locataire `/portal`, Bailleur `/`, Démarcheur `/listings`, Admin `/admin`) et sur tous les formats (Web, Mobile, PWA, TWA Android), les notifications de la cloche et des tableaux de bord sont strictement triées par `compareNotificationsDesc`. La notification la plus récente (« À l’instant ») s'affiche impérativement tout en haut (index 0), tandis que les notifications antérieures descendent progressivement en dessous. Aucune notification ne doit s'afficher à l'envers.

### 🔍 10. Guichet Public de Vérification (`/verify/[code]`)
- Page publique autonome permettant à toute autorité de vérifier la validité d'une quittance scellée par son numéro unique ou via scan du QR Code.

---

## 5. Parcours d'Authentification & Onboarding Conversationnel

L'authentification a été modernisée pour offrir une expérience fluide, sécurisée et adaptée aux spécificités africaines :

### Connexion Universelle (`/auth/login`)
- Connexion indifféremment par **Adresse Email** OU **Numéro de téléphone** (support des indicatifs internationaux ex: `+229 97 00 00 00` ou format local).
- Comptes officiels et authentiques scellés pour tester les différents rôles (Bailleur, Locataire, Démarcheur, Super-Admin).

### Inscription Conversationnelle par Étapes (`/auth/register`)
Le formulaire est orchestré sous forme de questions séquentielles ("questions l'une après l'autre", 6 étapes) :

1. **Étape 1 — Espace en Primo :** Sélection du rôle principal (`Bailleur`, `Locataire`, ou `Démarcheur`).
2. **Étape 2 — Identité :** Nom & Prénoms. Si entreprise/agence : raison sociale. Pour le bailleur : Numéro IFU (facultatif). Pour le démarcheur et agent : **Numéro IFU exigé** pour la conformité et traçabilité légale.
3. **Étape 3 — Coordonnées :** Email obligatoire ET Numéro de téléphone obligatoire avec sélecteur d'indicatifs nationaux.
4. **Étape 4 — État Civil :** Date de naissance et Lieu de naissance mondial (aucune restriction géographique).
5. **Étape 5 — Résidence & Géolocalisation :**
   - Détection automatique par GPS / Réseau / Fuseau horaire.
   - Si la résidence est hors Afrique (ex: France, Belgique, Canada), une question conditionnelle obligatoire s'affiche : **"Quel est le pays de votre projet immobilier ?"** (limité aux 14 pays UEMOA & CEMAC).
6. **Étape 6 — Sécurité & Validation :** Mot de passe, confirmation et récapitulatif du profil avant création du compte.

---

## 6. Moteur de Documents Officiels & PDF Haute Fidélité

Le service `src/lib/export/pdf-download.ts` génère des fichiers PDF vectoriels A4 par programmation pure avec la bibliothèque `jsPDF` :

1. **Quittance de Loyer Numérique :**
   - En-tête certifié avec identité du bailleur, IFU, coordonnées du locataire, lot concerné.
   - Période de loyer acquittée, montant en chiffres et lettres FCFA, date et canal d'encaissement.
   - Sceau officiel numérique LOCAGESTION et QR Code pointant sur l'URL de vérification `/verify/<receiptNumber>`.
2. **Contrat de Bail Conforme UEMOA / CEMAC / OHADA :**
   - 10 à 12 articles contractuels complets rédigés selon le droit applicable du pays.
   - Plafonnement légal des dépôts de garantie et avances.
   - Bloc de signature électronique avec horodatage et hash d'intégrité SHA-256.
3. **Mise en Demeure / Sommation de Payer :**
   - Courrier légal avec mention des délais d'injonction de payer et menaces de résiliation de plein droit devant les tribunaux compétents.

---

## 7. Sécurité, RLS & Multi-Tenancy (Supabase / PostgreSQL)

Le schéma de base de données PostgreSQL (intégré avec Supabase) dispose d'une politique de sécurité de niveau entreprise :

1. **Suppression des politiques permissives :** Aucune règle du type `Allow all access to...`.
2. **Isolation RLS Multi-Tenant étanche :**
   - Table `companies` : Seul le propriétaire authentifié (`user_id = auth.uid()`) peut lire et modifier son organisation.
   - Tables `payments`, `invoices`, `clients`, `products` : Accessibles uniquement si le `company_id` appartient à l'utilisateur connecté (`WHERE user_id = auth.uid()`).
   - Tables `invoice_items`, `invoice_installments` : Protégées par jointure d'appartenance sur la facture parente.
3. **Blocage absolu du rôle Anonyme (`anon`) :** Tout accès non authentifié aux données privées est rejeté au niveau de la couche SQL.
4. **Verrouillage des fonctions RPC & Triggers :**
   - `search_path = public` strictement figé pour prévenir les attaques par détournement de schéma.
   - Droits d'exécution révoqués sur `public` et `anon` pour `auto_confirm_user`, `rls_auto_enable` et `fn_sync_invoice_payments`.
5. **Indexation B-tree haute performance :** Index sur `user_id`, `company_id` et `invoice_id` garantissant des temps de vérification RLS inférieurs à 1 ms.

---

## 8. Cartographie Complète de la Structure des Fichiers

```
LOCAGESTION/
├── GEMINI.md                            # Ce fichier : Guide maître universel du projet
├── README.md                            # Présentation synthétique
├── package.json                         # Dépendances et scripts de démarrage
├── tsconfig.json                        # Configuration TypeScript
├── tailwind.config.ts                   # Thème StayWise, palettes et tokens de style
├── postcss.config.mjs                   # Configuration PostCSS
├── scripts/                             # Scripts de cycle de vie et daemon de production
│   ├── com.locagestion.server.plist    # Définition Launchd macOS (daemon port 3001)
│   ├── start-service.sh                # Démarrage du serveur en arrière-plan
│   ├── stop-service.sh                 # Arrêt propre du processus serveur
│   ├── restart-service.sh              # Redémarrage et vérification de santé HTTP
│   └── status-service.sh               # Vérification du code HTTP et du PID
├── src/
│   ├── app/                             # Pages Next.js 14 (App Router)
│   │   ├── layout.tsx                   # Layout racine avec Metadata & OpenGraph locagestion.site
│   │   ├── robots.ts                    # Génération automatique de robots.txt
│   │   ├── sitemap.ts                   # Génération automatique du sitemap.xml
│   │   ├── page.tsx                     # Tableau de bord principal du Bailleur
│   │   ├── globals.css                  # Feuilles de style Tailwind et animations
│   │   ├── auth/                        # Authentification
│   │   │   ├── login/page.tsx           # Connexion universelle (email ou téléphone)
│   │   │   └── register/page.tsx        # Inscription conversationnelle 6 étapes
│   │   ├── portal/page.tsx              # Espace Résident / Locataire
│   │   ├── listings/page.tsx            # Place de marché annonces & "Mes publications"
│   │   ├── properties/page.tsx          # Gestion du patrimoine immobilier
│   │   ├── leases/                      # Baux & Contrats
│   │   │   ├── page.tsx                 # Liste des baux, états des lieux et signatures
│   │   │   └── new/page.tsx             # Assistant de création d'un nouveau bail
│   │   ├── tenants/page.tsx             # Gestion et scoring des locataires
│   │   ├── payments/page.tsx            # Suivi des encaissements et quittances
│   │   ├── reminders/page.tsx           # Relances d'impayés et mises en demeure
│   │   ├── incidents/page.tsx           # Signalement et maintenance des réparations
│   │   ├── messages/page.tsx            # Messagerie directe avec contexte logement
│   │   ├── verify/[code]/page.tsx       # Guichet public de vérification des quittances
│   │   └── api/notifications/route.ts   # Endpoint API d'envoi d'emails/alertes
│   ├── components/                      # Composants d'interface modulaires
│   │   ├── layout/                      # Layout global
│   │   │   ├── Header.tsx               # En-tête (menu burger, profil, notifications)
│   │   │   ├── Sidebar.tsx              # Barre latérale (navigation selon rôle)
│   │   │   └── Footer.tsx               # Pied de page légal et mentions OHADA
│   │   ├── dashboard/                   # Composants du tableau de bord
│   │   │   ├── StatCards.tsx            # Cartes KPI
│   │   │   ├── RentCollectionBreakdown.tsx # Graphique de recouvrement
│   │   │   ├── RecentPaymentsTable.tsx  # Derniers encaissements
│   │   │   ├── ReceiptModal.tsx         # Modal d'affichage et téléchargement quittance
│   │   │   ├── WhatsAppReminderModal.tsx# Modèle de relance WhatsApp
│   │   │   ├── LandlordIncidentsSection.tsx # Incidents vus par le bailleur
│   │   │   └── QuickActionModal.tsx     # Actions rapides
│   │   ├── listings/                    # Annonces
│   │   │   ├── PublishListingModal.tsx  # Formulaire de publication d'annonce
│   │   │   └── EditListingModal.tsx     # Modal de modification d'une annonce
│   │   ├── leases/                      # Baux
│   │   │   ├── InspectionModal.tsx      # État des lieux contradictoire
│   │   │   ├── TenantSignLeaseModal.tsx # Signature locataire
│   │   │   ├── TransmitLeaseModal.tsx   # Envoi dématérialisé
│   │   │   └── ConfirmTerminateLeaseModal.tsx # Résiliation de bail
│   │   ├── portal/                      # Portail locataire
│   │   │   └── TenantDepartureModal.tsx # Déclaration de départ et restitution caution
│   │   ├── properties/                  # Propriétés
│   │   │   ├── NewPropertyModal.tsx     # Ajout d'immeuble ou maison
│   │   │   └── PropertyDetailModal.tsx  # Fiche technique d'un lot
│   │   ├── reminders/                   # Recouvrement
│   │   │   ├── IssueNoticeModal.tsx     # Émission de mise en demeure
│   │   │   ├── NoticeDetailsModal.tsx   # Détail juridique du préavis
│   │   │   └── NoticeEmailModal.tsx     # Notification électronique
│   │   ├── payments/
│   │   │   └── VerifyPaymentModal.tsx   # Validation de paiement Mobile Money
│   │   ├── profile/
│   │   │   └── UserProfileModal.tsx     # Modification du profil et pays du projet
│   │   ├── search/
│   │   │   └── GlobalSearchModal.tsx    # Recherche globale instantanée
│   │   └── ui/                          # Toasts et composants primitifs
│   │       ├── GlobalCenterToast.tsx    # Notifications centrales
│   │       └── GlobalDownloadToast.tsx  # Confirmation de téléchargement PDF
│   └── lib/                             # Logique métier, services et état global
│       ├── types.ts                     # Modèles TypeScript complets de l'application
│       ├── config/
│       │   └── site.ts                  # Configuration du domaine locagestion.site & URLs
│       ├── context/
│       │   └── space-context.tsx        # Contexte d'authentification et gestion d'espace
│       ├── legal/
│       │   └── country-tenancy-law.ts   # Moteur de lois locatives des 14 pays
│       ├── services/                    # Services métier découpés
│       │   ├── auth-service.ts          # Gestion session, stockage et démo users
│       │   ├── geo-service.ts           # Géolocalisation, GPS et coordonnées UEMOA/CEMAC
│       │   ├── listings-service.ts      # Gestion des annonces et de "Mes publications"
│       │   ├── lease-service.ts         # Cycle de vie et signatures des baux
│       │   ├── payment-service.ts       # Traitement des encaissements
│       │   ├── notice-service.ts        # Recouvrement et mises en demeure
│       │   ├── incident-service.ts      # Incidents domestiques et réparations
│       │   └── inspection-service.ts    # États des lieux
│       ├── export/
│       │   ├── pdf-download.ts          # Moteur de génération PDF haute fidélité
│       │   ├── csv-export.ts            # Exportation comptable au format CSV
│       │   └── download-notifier.ts     # Déclenchement des alertes de téléchargement
│       ├── money/
│       │   └── format.ts                # Formatage monétaire Franc CFA (XOF / XAF)
│       ├── notifications/
│       │   └── action-notifier.ts       # Dispatcher d'événements UI
│       └── data/
│           └── mock-data.ts             # Données de démonstration complètes
```

---

## 9. Technologies & Dépendances

| Technologie | Version | Rôle & Usage dans le projet |
|---|---|---|
| **Next.js** | `14.2.15` | Framework React Fullstack avec App Router, Server/Client Components |
| **React** | `18.3.1` | Bibliothèque d'interface utilisateur réactive |
| **TypeScript** | `5.6.3` | Typage statique strict sur l'ensemble des modules |
| **Tailwind CSS** | `3.4.14` | Framework CSS utilitaire avec palette de couleurs sur mesure |
| **Lucide React** | `0.453.0` | Pack d'icônes vectorielles cohérentes et légères |
| **jsPDF** | `4.2.1` | Génération dynamique côté client de PDF A4 officiels vectoriels |
| **Nodemailer** | `10.5.0` | Envoi d'emails transactionnels (relances, quittances) |
| **clsx & tailwind-merge** | `2.1.1 / 2.5.4` | Concaténation conditionnelle sécurisée des classes CSS |
| **Service Daemon (macOS)** | `launchd` | Démon système persistant sur le port `3001` (`com.locagestion.server`) |

---

## 10. Design System & Principes UI/UX

Le design de LOCAGESTION s'inspire des standards haut de gamme des meilleures PropTechs mondiales (StayWise, Airbnb, Stripe) tout en s'adaptant à l'ergonomie africaine :

- **Couleurs Principales :**
  - **Dark Navigation :** `#0e1117` pour la barre latérale, conférant une ambiance logicielle professionnelle et rassurante.
  - **Brand Pink / Rose Passion :** `#FF385C` / `#E11D48` utilisé pour les boutons d'appel à l'action primaires, les badges dynamiques et les accents forts.
  - **Succès & Paiements à jour :** Émeraude (`emerald-600` / `#059669`) pour les quittances certifiées et le statut locataire fiable.
  - **En attente / Modéré :** Ambre (`amber-500` / `#D97706`).
  - **Retards & Alertes :** Rouge cramoisi (`rose-600` / `red-600`).
- **Typographie :** Polices modernes sans-serif avec hiérarchie nette, graisse `font-black` sur les chiffres clés et montants en FCFA.
- **Ergonomie Mobile & Responsivité :**
  - Pas d'éléments qui se chevauchent : utilisation stricte de `whitespace-nowrap shrink-0` sur les badges d'état.
  - Le coin supérieur gauche de la barre de navigation est réservé exclusivement au bouton Hamburger `[ ☰ ]` sur mobile pour éviter toute collision avec d'anciens boutons de retour.
  - Formulaires aérés avec inputs de grande taille facilitant la saisie tactile sur smartphone.
- **Suppression Définitive du Mode Nuit sur la Landing Page (Pureté & Mode Jour Exclusif) :**
  - La Landing Page (`/` et `/accueil`) est **strictement et perpétuellement affichée en Mode Clair (Light Theme)**.
  - Le commutateur de bascule jour/nuit (`toggleTheme`) a été définitivement retiré du Header de la Landing Page.
  - Les variables de thème CSS de la landing page (`src/styles/landing.css`) définissent le Mode Clair dès `:root, .light` (`--color-background: #f8fafc`, `--color-surface: #ffffff`, verre dépoli translucide sur fond blanc).
  - Lors du chargement de la Landing Page (`LandingPage.tsx`), le système force immédiatement `root.classList.remove('dark')` et `root.classList.add('light')` pour garantir un rendu lumineux, une haute lisibilité et un contraste optimal pour tous les visiteurs.

---

## 11. Instructions Strictes & Règles d'Or pour les Futurs Modèles IA

Tout modèle d'Intelligence Artificielle ou ingénieur reprenant ce projet **DOIT STRICTEMENT RESPECTER** les règles suivantes :

1. **Ne jamais casser la séparation des 3 Espaces :**
   - Bailleur (`/`), Résident/Locataire (`/portal`), Démarcheur (`/listings`).
   - Ne jamais rajouter les boutons d'annonces dans la Sidebar du Bailleur.
2. **Respecter la règle de l'IFU Démarcheur & Agent :**
   - **L'IFU est exigé pour les démarcheurs et agents immobiliers** afin de garantir la conformité des mandats, la traçabilité des intermédiaires et la protection légale des commissions.
3. **Conserver la double compatibilité Email & Téléphone :**
   - Toute fonctionnalité d'authentification ou d'identification doit supporter aussi bien un numéro de téléphone africain/international qu'une adresse email.
4. **Prise en charge de la Diaspora :**
   - Ne jamais contraindre le lieu de naissance ou le pays de résidence à l'Afrique. Si l'utilisateur réside à l'étranger, lui demander simplement le **Pays du projet immobilier** dans l'UEMOA/CEMAC.
5. **Gestion du Serveur de Développement & Daemon :**
   - L'application tourne en permanence sur le **port 3001** (`http://localhost:3001`).
   - Pour redémarrer le service après une modification de structure, exécuter systématiquement :  
     `bash scripts/restart-service.sh` ou `npm run service:restart`.
6. **Vérification de Compilation Obligatoire :**
   - Toujours exécuter `npm run build` (ou `npx tsc --noEmit`) avant de considérer une tâche comme achevée afin de garantir l'absence totale de régressions TypeScript ou Next.js.
7. **Formatage Monétaire :**
   - Les montants doivent toujours être formatés via `formatFCFA()` (`src/lib/money/format.ts`) pour afficher le symbole `FCFA` avec séparation fine des milliers.
8. **Élimination à 100 % des Fuites de Bande Passante & Protection des Quotas Vercel (Règle d'Or Inviolable) :**
   - **Vérification systématique obligatoire à chaque intervention :** Tout modèle IA ou ingénieur reprenant le projet DOIT consulter et valider que l'architecture anti-fuite de bande passante demeure rigoureusement intacte.
   - **Polling strictement conditionné à la visibilité :** Aucun polling régulier ne doit s'exécuter en arrière-plan. Dès que l'onglet du navigateur ou l'application passe en arrière-plan (`document.visibilityState !== 'visible'`), tout intervalle de synchronisation doit être immédiatement détruit (`clearInterval`). La synchronisation ne reprend qu'au retour effectif en avant-plan (`visibilitychange`, `focus`, `online`).
   - **Réponse HTTP 304 Not Modified (0 octet) :** La route `/api/sync` doit toujours calculer son ETag MD5 et retourner immédiatement un code HTTP 304 Not Modified (0 octet de payload) ou un payload JSON minifié `notModified: true` lorsqu'aucune donnée n'a été altérée côté serveur.
   - **Mise en cache Edge Vercel active (`x-vercel-cache: HIT`) :** Interdiction absolue de réintroduire des en-têtes anti-cache globaux (`/(.*): max-age=0, no-cache`) dans `vercel.json` ou `next.config.mjs`. Les assets statiques, images et routes de contrôle de version doivent être servis par le réseau Edge CDN Vercel pour préserver le quota Fast Origin Transfer sous le seuil de sécurité.
   - **Anti-boucle POST :** Toute écriture locale vers le serveur (`SyncService.push()`) doit impérativement comparer son empreinte avec `lastPushedPayloadStr` pour empêcher toute boucle d'écriture réentrante infinie.

---

## 12. Règles de Sécurité Strictes & Modération IA Automatique

Pour garantir la sécurité, la moralité publique, la sérénité des familles et l'intégrité juridique de la plateforme sur les 14 pays des zones UEMOA & CEMAC, **un protocole de sécurité automatisé par IA (LOCAGESTION Shield)** régit l'ensemble de la plateforme :

### 🛡️ 1. Vérification Automatique Obligatoire Avant Toute Publication
- **Portée universelle :** S'applique à tous les espaces (Bailleurs, Démarcheurs, Particuliers) et à tous les modules d'annonces.
- **Délai d'analyse IA ultra-rapide (~2.3 secondes) :** Le contrôle de conformité ne dépasse pas quelques secondes. L'utilisateur visualise un écran de scan interactif en direct (étape 1 : visuels, étape 2 : anti-nudité/sexuel, étape 3 : anti-extorsion/rançon) avec chronomètre et barre de progression.
- **Mise en ligne ou rejet immédiats :**
  - **Si éligible :** L'annonce est validée avec le sceau de certification IA, immédiatement publiée sur toute la plateforme (catalogue public et "Mes publications") et l'utilisateur reçoit une notification instantanée (toast central géant et notification persistante dans la cloche).
  - **Si non éligible :** La publication est immédiatement bloquée avec affichage précis des infractions, une alerte haute priorité est transmise au Super-Admin (`/admin`) et l'utilisateur est notifié du motif pour correction.
- **Passage préalable par l'IA :** Aucune annonce ne peut être rendue publique sur la place de marché sans avoir validé l'analyse sémantique, textuelle et visuelle effectuée par le service `ModerationService` (`src/lib/services/moderation-service.ts`).

### 📷 2. Règle Stricte des Deux (2) Visuels Minimum
- **Obligation absolue :** Chaque annonce doit impérativement compter **au moins deux (2) photos ou vidéos représentatives** du bien immobilier (pièce de vie, chambre, sanitaires, cuisine ou façade).
- **Blocage technique :** Le bouton de soumission est désactivé et toute tentative d'enregistrement comportant 0 ou 1 seule photo est immédiatement rejetée avec un message d'instruction explicite. Les annonces fantômes sans visuels vérifiables sont bannies.

### 🚫 3. Tolérance Zéro Nudité & Propos à Caractère Sexuel
- **Analyse lexicale et heuristique :** Détection automatique des termes explicites, des expressions suggestives, des sollicitations érotiques, du racolage, des chambres de passe, des offres de massages naturistes/sensuels et du libertinage.
- **Analyse des fichiers médias :** Inspection des noms de fichiers, balises URL et descripteurs visuels pour interdire les photos dénudées, en lingerie provocante ou tout contenu NSFW/adulte.
- **Sanction :** Blocage immédiat de la publication (`status: 'rejete'`, sévérité `CRITICAL`).

### 🚨 4. Tolérance Zéro Rançonnement, Extorsion & Arnaques Financières
- **Protection contre le chantage :** Blocage instantané de tout texte contenant des menaces, tentatives de rançonnement ou chantage à la divulgation d'informations privées.
- **Interdiction formelle de paiement avant visite :** Détection et neutralisation des annonces exigeant un transfert d'argent (Wave, TMoney, MTN MoMo, Orange Money, virement bancaire) ou des "frais de réservation / visite" préalables à la visite physique des lieux.

### 👑 5. Compte Super-Administrateur & Console de Gestion (`/admin`)
- **Compte Super-Admin dédié (Sécurisé & Cloisonné) :**  
  - Email : `admin@locagestion.site`  
  - Mot de passe officiel scellé : `Omega#Admin2027!LocaSecurity` (compatible `Admin2027!LocaSecurity` et mot de passe maître)  
  - Téléphone : `+229 01 96 68 92 77`  
  - Rôle : `admin`
  - Invalidation globale : `adminSessionVersion = 'sec_v2_20261118_revoked_all'` déconnecte automatiquement tout appareil ayant conservé l'ancienne session.
  - RLS PostgreSQL & Applicatif : Matrice complète définie dans `supabase/migrations/20261118_rls_compartments_policies.sql`.
- **Signalement automatique et horodaté :** Dès qu'une infraction est détectée lors d'une tentative de publication ou de modification, une **Alerte de Sécurité** est automatiquement générée et transmise dans la console Super-Admin (`/admin`).
- **Pouvoirs de l'Administrateur :**  
  - Consultation en direct du journal d'infractions (auteur, téléphone, email, extrait incriminé, date exacte).  
  - Maintien du blocage, suppression définitive ou dérogation administrative exceptionnelle.  
  - Supervision globale de toutes les annonces et mise en pause instantanée de toute publication suspecte.

---

## 13. Règle d'Or d'Intégrité Absolue des Comptes & Scellement Immuable

> **RÈGLE INVIOLABLE SUR TOUTE LA PLATEFORME (WEB, MOBILE ET APPLICATION)**  
> Tout développeur, administrateur ou modèle d'Intelligence Artificielle intervenant sur LOCAGESTION doit obligatoirement et strictement appliquer cette règle sans aucune exception.

### 🔒 1. Unicité Stricte et Absolue (Règle 1:1:1:1:1)
Chaque compte utilisateur sur LOCAGESTION est fondé sur une relation bijective et rigoureuse :
- **1 seul compte**
- **1 seul et unique mot de passe** (interdiction formelle et définitive d'avoir ou de tolérer 2 mots de passe pour un même compte).
- **Mots de passe obligatoirement distincts entre comptes différents :** Deux comptes différents ne doivent JAMAIS partager le même mot de passe (ex : compte bailleur `jobovog@gmail.com` avec son mot de passe unique `Forever1122$`, distinct du compte locataire `jojovog007@gmail.com` avec son mot de passe unique `Lolo1000$`, et du compte locataire `theodoradjigla@gmail.com` avec son mot de passe unique `Jesusmonroi@2026`).
- **1 seul numéro de téléphone**
- **1 seule adresse email**
- **1 seul matricule officiel unique** (attribué de façon déterministe et certifiée).

### 🛡️ 2. Scellement Définitif Post-Création
Dès la création ou l'enregistrement d'un compte sur le Web, Mobile ou Appli :
- **L'Identité Civile (Nom de famille & Prénom(s))** est **SCELLÉE & IMMUABLE**.
- **L'Adresse Email** est **SCELLÉE & IMMUABLE**.
- **Le Numéro de Téléphone** est **SCELLÉ & IMMUABLE**.
- **Le Matricule Officiel Unique** est **SCELLÉ & IMMUABLE**.
Ces informations garantissent la force probante juridique des baux électroniques et quittances certifiées (QR code scellé vérifiable par les tribunaux, banques et administrations). Elles ne peuvent en aucun cas être altérées après création du compte.

### 🔑 3. Seul le Mot de Passe est Modifiable
- **Le mot de passe est l'unique identifiant modifiable** du compte utilisateur.
- Sa modification s'effectue depuis la procédure sécurisée **« Mot de passe oublié ? »** accessible sur la page de connexion (`/auth/login`).

### 👤 4. Personnalisation Garantie des Préférences Visuelles & Commerciales
- **Nom d'entreprise / Agence :** Optionnel pour les bailleurs et démarcheurs. Dès sa saisie, modification ou suppression dans le profil, il est immédiatement répercuté et garanti de façon pérenne sur toutes les annonces publiées, les en-têtes et les quittances, sans jamais être écrasé par une valeur mockée par défaut.
- **Photo de profil / Avatar :** Tout changement d'avatar ou import de photo par l'utilisateur (bailleur, démarcheur, locataire) est immédiatement synchronisé et persisté de manière définitive sur tous les espaces (Web, Mobile, Application) sans jamais être écrasé par les images Unsplash mockées initiales.

---

## 14. Parcours d'Invitation, Vérification Email & Passeport Solvabilité

### 📩 1. Invitation & Onboarding Locataire
- **Champs séparés sur la même ligne :** Dans la modale d'invitation d'un nouveau locataire (`/tenants`), les champs **Nom** et **Prénom** sont distincts mais disposés côte à côte sur la même ligne (`grid grid-cols-2 gap-3`).
- **Expédition Multi-Canal Automatique :** Lors de l'envoi de l'invitation, le lien unique sécurisé est automatiquement expédié par **Email** (via SMTP Gmail / API) et par **SMS** (via passerelle SMS / lien de composition natif), en plus du lien direct WhatsApp et du bouton Copier.

### 🛡️ 2. Confirmation d'Email Strictement Obligatoire
- **Interdiction d'accès anticipé :** Tout compte créé reste en statut `emailVerified: false` avec connexion automatique bloquée (`autoLogin: false`). Aucune redirection vers l'Espace Locataire ou Bailleur n'est autorisée avant confirmation.
- **Validation bilatérale :** L'activation s'effectue soit par saisie du code à 6 chiffres dans l'interface, soit par clic sur le lien sécurisé `/auth/verify?email=...&code=...`.
- **Blocage à la connexion :** Tout utilisateur non vérifié tentant de se connecter sur `/auth/login` est immédiatement notifié et bloqué jusqu'à confirmation de son email.

### 🟢 3. Passeport Solvabilité Locataire
- **Score initial garanti :** Tout nouveau compte locataire débute avec un score maximal de **100/100 en VERT vif**.
- **Paliers d'évolution :**
  - **85 - 100 :** Vert (Excellent payeur, ponctualité exemplaire).
  - **70 - 84 :** Bleu (Bon payeur, retards occasionnels régularisés sous 5 jours).
  - **50 - 69 :** Orange (Paiements partiels ou retards fréquents au-delà du 10 du mois).
  - **0 - 49 :** Rouge (Impayés prolongés, mises en demeure).

---

## 15. Règle d'Exécution Immédiate & Déploiement Instantané Universel (Web, Mobile & Appli)

> **RÈGLE FONDAMENTALE D'INGÉNIERIE & D'EXÉCUTION INSTANTANÉE**  
> **Toute modification, correction ou mise à jour effectuée dans Antigravity sur le projet LOCAGESTION doit immédiatement et instantanément s'exécuter sur toute la plateforme, sur tous les espaces (Bailleur, Locataire, Démarcheur, Admin), sur Web, Mobile et Application afin que les utilisateurs aient en permanence et sans délai la dernière version à jour.**

### ⚡ Directives d'Application Strictes :
1. **Transversalité & Cohérence Omnicanale :**
   - Aucune modification ne doit rester isolée sur un seul écran ou dans un seul espace.
   - Toute donnée, information d'identité (nom, prénom, matricule, coordonnées), modalité contractuelle ou correctif visuel doit se propager instantanément et de façon cohérente à travers l'ensemble des modules : Espace Bailleur (`/`), Espace Résident / Locataire (`/portal`), Place de marché Annonces (`/listings`), Console Admin (`/admin`), formats d'export PDF officiels et messagerie.
2. **Exécution & Validation Immédiates :**
   - Chaque intervention doit être compilée (`npm run build`) et validée avec zéro erreur.
   - Le service local en arrière-plan (daemon macOS sur le port 3001) doit être immédiatement testé et confirmé actif (`HTTP 200`).
3. **Poussée Git & Déploiement Cloud Automatique :**
   - Tout lot de modifications validé doit être immédiatement commité et poussé sur la branche principale (`git push origin main`), déclenchant ainsi le déploiement continu instantané sur la plateforme de production en ligne (`https://locagestion.site` / Vercel).
4. **Synchronisation du Cache Utilisateur :**
   - Les modifications doivent s'exécuter en temps réel sans nécessiter de purge manuelle de cache par les utilisateurs sur Web, navigateur mobile ou application PWA. L'endpoint d'API de synchronisation (`/api/sync`) doit être systématiquement notifié.

---

## 16. Certification TWA Android, Google Play Store & Digital Asset Links

> **CONFORMITÉ APPLICATION MOBILE NATIVE ANDROID (TWA / GOOGLE PLAY STORE)**  
> **L'application Android LOCAGESTION (`com.locagestion.app`) repose sur l'architecture Trusted Web Activity (TWA). Pour garantir un affichage en plein écran 100% natif (sans logo Chrome au démarrage ni barre d'adresse URL supérieure), la validation cryptographique Digital Asset Links doit être rigoureusement maintenue.**

### 🔑 1. Double Empreinte SHA-256 Obligatoire
Le fichier `public/.well-known/assetlinks.json` et la route API `src/app/.well-known/assetlinks.json/route.ts` doivent **impérativement** contenir les deux empreintes SHA-256 suivantes dans `sha256_cert_fingerprints` :
1. **Clé officielle de signature Google Play Store :**  
   `D1:83:13:89:32:2D:99:6A:3D:0D:46:6C:96:19:5B:CA:82:B4:93:F4:A2:52:57:6D:7C:91:AC:C9:CC:DC:15:F3`  
   *(Appliquée automatiquement par Google Play lors du téléchargement de l'application depuis le Play Store).*
2. **Clé d'importation / Keystore local (`signing.keystore`) :**  
   `17:D7:54:87:D1:95:11:84:F3:97:FC:6C:52:5F:A5:12:ED:EE:E5:AF:D4:82:BC:EE:5A:62:3A:89:C4:B2:A3:8F`  
   *(Utilisée pour les installations directes de test par fichier APK).*

### 🚫 2. Interdiction Absolue de Redirection HTTP sur le Domaine Apex
- L'URL `https://locagestion.site/.well-known/assetlinks.json` doit répondre **directement en HTTP 200 OK** avec le header `Content-Type: application/json`.
- **Aucune redirection (301, 302, 307, 308)** vers `www.locagestion.site` n'est permise pour ce fichier. Dans Vercel, le domaine `locagestion.site` doit être configuré avec `"redirect": null` pour servir la production directement, car le protocole de vérification TWA Android rejette immédiatement toute redirection pour des raisons de sécurité.

---

## 17. Pérennité du Catalogue d'Annonces & Restitution Multi-Baux Intégrale

> **GARANTIE DE DIFFUSION PERMANENTE & STABILITÉ MULTI-BAUX**

### 🌐 1. Sanctuaire des Annonces de Référence (Immunité Anti-Purge)
- Les annonces certifiées et officielles de référence portant un préfixe d'ID `list-` ou une référence officielle `A-<PAYS>-XXXXX` (notamment `A-BJ-17635` pour le Studio UAC Calavi) bénéficient d'une **immunité absolue contre la purge automatique des 30 jours**.
- Le moteur `ListingsService.getCustomListings()` réinjecte automatiquement le catalogue de référence dès que le stockage local est vide ou altéré.
- Le moteur de synchronisation `SyncService.sync()` synchronise dorénavant les annonces serveur (`/api/sync`) vers le cache local sur Web et Mobile.

### 📝 2. Restitution Plurielle des Baux de Jojo VOG
- Le compte scellé locataire `jojovog007@gmail.com` (`LOCA-MAT-BJ-17635`) dispose en permanence de ses 3 baux actifs multi-bailleurs :
  1. `BAIL-2026-421` (Chambre Salon Sanitaire Allada — Bailleur VOGLOSSOU JOHANE — 25 000 FCFA — Actif)
  2. `BAIL-2026-MAG-102` (Magasin A4 Dantokpa — Bailleur MAMADOU DIALLO — 65 000 FCFA — Actif)
  3. `BAIL-2026-COM-205` (Boutique N° 12 Akpakpa — Bailleur AÏCHA TOURÉ — 40 000 FCFA — Actif)
- Un quatrième bail de test en attente de signature (`BAIL-2026-422`, Studio Meublé Calavi, 35 000 FCFA) est rattaché à l'annonce `A-BJ-17635`. Sa contresignature dans l'Espace Locataire déclenche le retrait immédiat de l'annonce d'Internet avec notification horodatée.
- Le comparateur d'appartenance `isLeaseMatchingUser` inspecte rigoureusement `l.tenantMatricule || (l as any).matricule` et `isCanonicalJojoVog` pour garantir un affichage sans faille dans `/portal`.

---

## 18. Règle d'Or d'Élimination à 100 % des Fuites de Bande Passante & Protection du Quota Vercel

> **RÈGLE ARCHITECTURALE VITALE POUR LA VIABILITÉ DE LA PLATEFORME (VERCEL & FORFAITS DATA MOBILES)**  
> **L'ensemble du code de LOCAGESTION doit garantir une consommation de bande passante rigoureusement minimale sur le cloud Vercel (Fast Origin Transfer) ainsi que sur les terminaux mobiles et ordinateurs des utilisateurs. Tout modèle IA ou développeur doit obligatoirement respecter les 4 piliers ci-dessous.**

### 🛑 1. Pilier 1 — Polling Stoppé en Arrière-Plan (Visibility Gating)
- **Principe absolu :** ZÉRO requête de synchronisation ou de fond ne doit être émise lorsque l'utilisateur n'est pas activement sur l'application.
- **Mécanisme technique :**
  - Le service `SyncService.init()` écoute l'événement `document.addEventListener('visibilitychange')`.
  - Dès que `document.visibilityState !== 'visible'` (onglet masqué, fenêtre minimisée, écran éteint sur smartphone, changement d'application sur Android), le timer est **immédiatement détruit** via `clearInterval(syncIntervalId)` et mis à `null`.
  - Lorsque l'utilisateur revient en avant-plan (`document.visibilityState === 'visible'`), une synchronisation unique de réveil est déclenchée, puis un nouvel intervalle temporisé démarre.
- **Intervalle de veille active :** En premier plan, la fréquence de synchronisation est fixée à **45 secondes** (`SYNC_INTERVAL_ACTIVE = 45000`). Toute fréquence inférieure (ex: 5s ou 10s) pour un polling global est strictement interdite car elle épuise inutilement les quotas serveur.
- **Rattrapage d'événements :** En complément, les événements utilisateur naturels (`window.addEventListener('focus')`, `online`, `pageshow`) assurent la mise à jour immédiate sans surcharger l'intervalle régulier.

### ⚡ 2. Pilier 2 — Réponse Instantanée HTTP 304 Not Modified (0 Octet Transféré)
- **Empreinte cryptographique ETag (MD5) :**
  - Dans `/api/sync`, le serveur génère un hash MD5 déterministe de l'état agrégé des données (`leases`, `notifications`, `users`, `listings`, `properties`, etc.).
  - Le hash est renvoyé au client sous forme d'en-tête standard `ETag: "<hash>"`.
  - Le client (`SyncService`) stocke ce hash dans `localStorage` (`locagestion:sync_etag`) et le transmet lors de chaque appel via le header `If-None-Match` ainsi que le paramètre d'URL `?etag=`.
- **Court-circuit HTTP 304 :**
  - Si le hash transmis par le client correspond exactement à l'ETag actuel du serveur, ce dernier répond **immédiatement en HTTP 304 Not Modified avec un corps vide (0 octet)** ou un JSON ultra-minifié de confirmation `{ success: true, notModified: true, etag }` (71 octets au lieu de dizaines de kilo-octets).
  - Aucune donnée métier n'est sérialisée ni renvoyée sur le réseau quand rien n'a changé, divisant la bande passante par plus de 1000.

### 🌐 3. Pilier 3 — Mise en Cache Edge Vercel Active (`x-vercel-cache: HIT`)
- **Préservation du Fast Origin Transfer Vercel :** Le quota gratuit ou payant Vercel ("Fast Origin Transfer") facture chaque octet transféré directement depuis les fonctions Serverless / Node.js vers l'extérieur. Tout ce qui est mis en cache sur le réseau CDN Edge Vercel ne consomme pas le quota Fast Origin !
- **Configuration Edge CDN (`vercel.json`) :**
  - Les bundles JavaScript et styles (`/_next/static/(.*)`) sont mis en cache immuable : `Cache-Control: public, max-age=31536000, immutable`.
  - Les médias, icônes et polices (`/(images|icons|fonts|assets)/(.*)`) sont mis en cache longue durée : `Cache-Control: public, max-age=86400, stale-while-revalidate=604800`.
  - Les routes légères de détection de version (`/api/version`) disposent d'un cache Edge avec révalidation en arrière-plan : `Cache-Control: public, s-maxage=60, stale-while-revalidate=300`.
- **Interdiction Formelle :** Ne **JAMAIS** réintroduire dans `vercel.json` ou dans les middlewares une directive globale anti-cache du type `"/(.*)": "max-age=0, no-cache, no-store"` qui forcerait Vercel à désactiver son CDN mondial et acheminerait chaque requête statique vers l'origine.

### 🛡️ 4. Pilier 4 — Garde-Fou Anti-Boucle Infinie d'Écriture (Push Loop Guard)
- **Problème prévenu :** Dans une architecture de synchronisation bidirectionnelle, un client qui fusionne les données serveur et déclenche un `push()` immédiat au serveur risquerait de provoquer une cascade infinie de requêtes POST.
- **Verrou d'intégrité :**
  - `SyncService` maintient en mémoire la variable `lastPushedPayloadStr`.
  - Avant tout appel `fetch('/api/sync', { method: 'POST' })`, le payload est sérialisé et comparé à `lastPushedPayloadStr`.
  - Si le contenu est identique au dernier push validé, l'émission est **immédiatement bloquée** côté client, protégeant la plateforme contre toute boucle réentrante.

### 📋 5. Protocole de Vérification Systématique pour les Modèles IA & Développeurs
Avant de conclure toute tâche impliquant la synchronisation, le réseau, les appels API ou le fichier `vercel.json`, l'IA doit valider les 5 points de contrôle suivants :
1. ✅ **Visibilité :** Le polling s'arrête-t-il bien quand l'onglet passe en arrière-plan ?
2. ✅ **ETag / 304 :** L'appel GET `/api/sync` avec `If-None-Match` renvoie-t-il bien un HTTP 304 ou `notModified: true` ?
3. ✅ **Fréquence :** Aucun `setInterval` régulier n'a-t-il une période agressive inférieure à 45 secondes pour la synchronisation générale ?
4. ✅ **Headers Edge :** Le fichier `vercel.json` maintient-il la mise en cache CDN Edge des assets et routes appropriées ?
5. ✅ **Zéro boucle :** Aucun composant React ne déclenche-t-il de `SyncService.sync()` ou `push()` à l'intérieur d'un rendu non stabilisé (`useEffect` sans dépendances appropriées) ?

---

## 19. Règle d'Or Anti-Contournement de la Formule Sérénité & Cloisonnement Espèces / Mobile Money

> **RÈGLE COMMERCIALE & ARCHITECTURALE ESSENTIELLE POUR LA VIABILITÉ ÉCONOMIQUE DE LOCAGESTION**  
> **La Formule Sérénité (0 FCFA d'abonnement fixe par mois) tire son modèle de rémunération de la commission de 2% prélevée sur chaque loyer réglé via la passerelle Mobile Money (Wave, MTN MoMo, Moov Money, Orange Money, Celtiis Cash, Carte Bancaire). Tout modèle IA et tout développeur doit impérativement respecter les règles de cloisonnement ci-dessous.**

### 🛑 1. Vulnérabilité de Contournement Neutralisée
- **Faille prévenue :** Un bailleur ayant atteint le plafond de 2 baux en Formule Découverte active la Formule Sérénité à 0 FCFA pour débloquer la signature de baux illimités (3 baux et plus). S'il s'arrange ensuite avec ses locataires pour percevoir les loyers en espèces (« de la main à la main ») ou par virement bancaire personnel en dehors de LOCAGESTION, il profiterait d'un accès illimité à vie sans que la plateforme ne perçoive le moindre centime.
- **Principe de cloisonnement strict :**
  - **Formule Découverte (0 FCFA / 1 à 2 baux max) :** Tous les modes de paiement (Espèces, Virement et Mobile Money) sont tolérés sans commission pour permettre au bailleur de tester la plateforme.
  - **Formule Sérénité (0 FCFA fixe / Baux Illimités) :** STRICTEMENT RÉSERVÉE aux encaissements automatisés par Mobile Money via la passerelle intégrée. L'enregistrement manuel de paiements en espèces (`especes`) ou virements bancaires hors-plateforme (`virement`) est **rigoureusement verrouillé et désactivé** (`PlanService.canRecordPaymentMethod`). Les quittances scellées avec QR code de vérification sont émises exclusivement pour les loyers acquittés via la plateforme.
  - **Formule Entreprise & Pro (5 000 FCFA / 30 jours) :** Encaissements en **Espèces, Chèques, Virements et tous canaux 100% LIBRES & ILLIMITÉS à 0% de commission plateforme**. Quittances certifiées scellées illimitées pour l'ensemble des modes de paiement.

### ⚡ 2. Implémentation & Garde-Fous Techniques
1. **Verrouillage Intégral du Bouton « Encaisser Loyer » (`PlanService.canLandlordRecordManualPayment`) :**
   - Dès lors qu'un bailleur est en Formule Sérénité, tout clic sur le bouton **« Encaisser loyer »** (dans le Header, dans `/payments` ou dans `/tenants`) est **immédiatement refusé et bloqué à la source**.
   - Le système affiche la notification de blocage officielle :
     > *« La Formule Sérénité (0 FCFA fixe) repose exclusivement sur l’encaissement automatisé par Mobile Money (Wave, MTN MoMo, Moov Money, Orange Money, Celtiis). L’encaissement manuel de loyers est strictement réservé à la Formule Entreprise & Pro (5 000 FCFA / 30 jours, 0% de commission). »*
   - La modal d'activation de la Formule Pro (`UpgradePlanModal` avec onglet Pro pré-sélectionné) s'ouvre automatiquement pour permettre un surclassement instantané.
2. **Modal d'Action Rapide (`QuickActionModal.tsx`) :**
   - Si la modal est invoquée avec l'action `new_payment` sous Formule Sérénité, elle affiche directement un écran de blocage hermétique avec bouclier d'alerte, explication détaillée et bouton de bascule vers le Pack Pro.
3. **Tableau de Bord des Paiements (`/payments`) :**
   - Un bandeau pédagogique rappelle au bailleur en Sérénité que ses encaissements et quittances sont automatisés à 100% via Mobile Money, avec un raccourci pour débloquer les encaissements manuels en passant en Pro.
4. **Landing Page & Grille Tarifaire (`LandingPricing.tsx` & `UpgradePlanModal.tsx`) :**
   - Affichage transparent dans les cartes de prix et la FAQ de la règle : Sérénité = 100% Mobile Money automatisé (reversement programmé dès le 7 du mois de 98% net, encaissements manuels bloqués), Pro = 5 000 FCFA / 30 jours, tous canaux libres à 0% de commission.
   - **Mention Obligatoire Formule Pro :** La mention « **Le reversement au bailleur de 100 % exécuté dès le 7 du mois** » doit impérativement figurer sur la Landing Page (`LandingPricing.tsx`), dans la modale d'upgrade (`UpgradePlanModal.tsx`) et dans le service de plans (`plan-service.ts`), rappelant au bailleur qu'aucune commission n'est prélevée sur ses encaissements et que 100 % des loyers perçus lui sont reversés dès le 7 de chaque mois.
5. **Console de Déboursement & Reversements Bailleurs Super-Admin (`/admin` & `PayoutService`) :**
   - Suivi comptable en temps réel des encaissements Mobile Money FedaPay (100 %) conservés sur le compte marchand `acc_3137475447` (MONROY AG).
   - Décomposition mathématique scellée : 2 % conservés par LOCAGESTION (commission plateforme Sérénité) et 98 % nets à reverser aux bailleurs partenaires (reversement programmé dès le 7 du mois).
   - Gestion des déboursements classiques (retraits et virements vers les comptes Wave, MTN, Moov ou bancaires des bailleurs) pendant la suspension temporaire de l'API Payouts automatisée de FedaPay.
   - Scellement des preuves de virement (référence de transaction, opérateur, date/heure, administrateur) et notification officielle automatique délivrée au bailleur dans sa cloche.

---

## 20. Règle d'Or de Gratuité Intégrale pour Locataires & Démarcheurs et Exclusivité des Formules aux Bailleurs

> **RÈGLE MÉTIER & COMMERCIALE FONDAMENTALE INVIOLABLE**  
> **La plateforme LOCAGESTION reste et demeure 100 % ENTIÈREMENT GRATUITE DANS SON INTÉGRALITÉ pour tous les Locataires et tous les Démarcheurs (agents immobiliers indépendants publiant des annonces de mandats). Les formules tarifaires et forfaits d'abonnement (Découverte 0 FCFA, Sérénité 2%, Entreprise & Pro 5 000 FCFA) sont destinées EXCLUSIVEMENT aux BAILLEURS (propriétaires et gestionnaires de parcs immobiliers).**

### 1. Gratuité Perpétuelle du Locataire (`role: 'locataire'`)
- Accès illimité et permanent au Portail Résidentiel (`/portal`).
- Recherche géolocalisée et consultation d'annonces.
- Signature électronique certifiée du contrat de bail conforme OHADA.
- Paiement de loyer sécurisé par Mobile Money (Wave, MTN, Moov, Orange, Celtiis) ou déclaration de virement.
- Émission et téléchargement illimités des Quittances Officielles PDF certifiées avec QR Code scellé.
- Téléversement contradictoire des États des Lieux avec photos horodatées.
- Passeport Solvabilité certifié gratuit (démarrage à 100/100).
- Signalement des pannes et messagerie directe avec le bailleur.
- **Zéro abonnement, zéro frais d'inscription, zéro commission prélevée sur le locataire.**

### 2. Gratuité Perpétuelle du Démarcheur (`role: 'demarcheur'`)
- Accès illimité et sans abonnement au Portail Annonces (`/listings`).
- Publication, modification, mise en pause et suppression de mandats immobiliers sans limite de quota d'annonces.
- Organisation des visites et messagerie en direct avec les candidats locataires.
- Seul le service optionnel de mise en avant promotionnelle (Boost FedaPay Live : 1 000 FCFA, 2 500 FCFA ou 4 500 FCFA) est facturé à l'acte s'il souhaite sponsoriser une annonce spécifique.
- **Aucun abonnement mensuel ni formule de gestion locative n'est imposé au démarcheur.**

### 3. Exclusivité Stricte des Formules aux Bailleurs (`role: 'bailleur'`)
- Les formules d'abonnement (Formule Découverte 0 FCFA pour 2 baux, Formule Sérénité 2 % / loyer perçu, Formule Entreprise & Pro 5 000 FCFA / 30 jours) s'adressent **exclusivement aux propriétaires et gestionnaires bailleurs** pour la gestion de leurs baux, l'émission des quittances propriétaires et le recouvrement.
- Dans l'interface utilisateur, la Sidebar, le Header, les profils et la console Super-Admin (`/admin`), aucun bouton ni statut de surclassement de formule de bailleur ne doit être présenté aux profils Locataires ou Démarcheurs.

---

## 21. Règle d'Or de Transmission Instantanée & Zéro Perte des Signalements de Pannes & Incidents Locatifs

> **RÈGLE CRITIQUE D'EXPÉRIENCE UTILISATEUR & DE SÉCURITÉ TECHNIQUE LOCATIVE**  
> **Dès qu'un locataire signale une panne ou un incident locatif (fuite d'eau, panne électrique, serrurerie, fissures, climatisation) depuis son espace (`/portal` ou `/incidents`), l'alerte DOIT parvenir IMMÉDIATEMENT et SANS AUCUN DÉLAI au bailleur concerné : à la fois dans sa Cloche de notifications (Header) et sur le badge compteur du Menu Principal (Sidebar).**

### 1. Résolution Automatique & Liaison Déterministe au Bailleur
- Tout incident créé par `IncidentService.addIncident` effectue une résolution automatique du contrat de bail (`LeaseService.getLeases()`) correspondant au locataire par email, téléphone, matricule ou nom.
- L'incident (`ReportedIncident`) et la notification (`LandlordNotification`) sont impérativement scellés avec :
  - `leaseId` : référence du contrat de bail.
  - `landlordId` : identifiant unique du bailleur.
  - `landlordEmail` : adresse email officielle du bailleur.
  - `landlordPhone` : téléphone direct du bailleur.
  - `landlordName` : identité du bailleur.
  - `property` & `unit` : désignation exacte du bien et du lot.
- **Interdiction formelle du filtrage intempestif :** Le moteur de filtrage `LeaseService.getLandlordNotifications` et `IncidentService.getIncidentsForLandlord` doit garantir que le bailleur destinataire, ainsi que l'administrateur de la plateforme, reçoivent la notification dès sa création sans risque d'exclusion.

### 2. Réactivité Instantanée Multi-Canaux (Cloche & Menu Principal)
- **Cloche de Notification (`Header.tsx`) :**
  - Écoute active en temps réel des événements `locagestion:incidents_updated` et `locagestion:notifications_updated`.
  - Canal inter-onglets `BroadcastChannel('locagestion_realtime')` pour une actualisation instantanée sans rechargement de page.
  - Polling de sécurité réactif toutes les 5 secondes pour rafraîchir le compteur sans jamais laisser de notification en attente.
- **Menu Principal (`Sidebar.tsx`) :**
  - Actualisation immédiate du badge ambre `badgeCount: pendingIncidents` sur l'élément *« Pannes & Interventions »* (`/incidents`).
  - Synchronisation temps réel via `BroadcastChannel`, `storage` events et intervalle régulier de 5 secondes.

### 3. Synchronisation Universelle Web, Mobile & Centralisée (`/api/sync`)
- Chaque signalement de panne est poussé immédiatement vers le point de synchronisation central `/api/sync` (`POST`) pour persister dans `incidents.json` et `landlord_notifications.json`.
- Toute session mobile (PWA, TWA Android, navigateur smartphone) synchronise les incidents entrants en temps réel dès la prise de focus ou via l'intervalle actif.
- Un incident ne peut quitter le compteur d'alerte (`pendingIncidents`) QUE lorsque le bailleur l'a consulté ou que son statut est passé à `'resolu'`.

### 4. Attribution Artisan & Réactivité Côté Locataire (Zéro Rupture & Navigation Déterministe)
- **Notification Complète et Ciblée (`TenantNotificationService.notifyIncidentUpdated`) :**
  - Dès qu'un artisan est mandaté par le bailleur, la notification transmise au locataire intègre obligatoirement l'identité de l'artisan (`artisanName`), son corps d'état (`artisanTrade`), son contact direct (`artisanPhone`), l'identifiant du signalement (`incidentId`), ainsi que les coordonnées du locataire (`tenantEmail`, `tenantPhone`).
  - Le titre de la notification affiche explicitement : *« 🛠️ Artisan Mandaté par votre Bailleur »*.
  - L'action associée et le lien dirigent directement vers la fiche technique `/incidents`.
- **Affichage Immédiat en Tête de Portail (`/portal`) :**
  - Tout artisan mandaté pour une panne en cours s'affiche en tête absolue de l'Espace Résidentiel (`activeTab === 'accueil'`), dans un bandeau officiel présentant les coordonnées directes de l'artisan, ses notes d'intervention et deux boutons d'action instantanés : **« Appeler »** et **« WhatsApp »**.
- **Fermeture & Disparition Ergonomique de la Bannière Artisan :**
  - La bannière d'intervention artisan de l'Accueil Résident intègre une **croix de fermeture dédiée (« X »)** dans l'angle supérieur droit.
  - Un clic sur la croix « X » ferme et masque immédiatement la bannière.
  - De même, un clic sur le corps de la bannière ou sur le bouton *« Détails »* redirige vers `/incidents` tout en masquant la bannière d'accueil pour dégager la vue du tableau de bord.
  - L'état de fermeture est persisté (`locagestion:dismissed_artisan_banners`) pour éviter toute réapparition intempestive au rafraîchissement tant qu'aucun nouvel artisan n'est assigné.
- **Clic Intégral sur les Cartes de Notifications (`Header.tsx`) :**
  - Dans la cloche de notification, toute la carte de notification locataire est interactive (`cursor-pointer`). Un clic n'importe où sur l'élément ouvre directement le dossier concerné sans obliger l'utilisateur à chercher un sous-bouton miniature.
- **Élimination des Boucles d'Ouverture et Redirections Fantômes :**
  - L'accès aux tickets d'intervention s'effectue via `/incidents`. Les paramètres d'URL temporaires (`action=...`) sont purgés proprement pour empêcher toute réouverture intempestive de formulaires au rechargement de page.

### 5. Règle d'Unification des Enregistrements dans le Modal d'Incident (Bouton Unique « Enregistrer les modifications »)
- **Interdiction Formelle des Boutons Intermédiaires Dispersés :** Aucun bouton d'enregistrement partiel (tel que *« Enregistrer l'attribution »* ou *« Enregistrer les notes »*) ne doit figurer dans le modal de traitement d'incident (`LandlordIncidentModal`).
- **Enregistrement Unifié Tout en Bas :** L'ensemble des éléments modifiés dans la fiche (attribution de l'artisan technicien, téléphone WhatsApp, corps de métier, règlement & montant en FCFA répercuté dans *Dépenses & Travaux*, statut du règlement, facture/reçu artisan, notes de suivi & constat de résolution, et statut) DOIT s'enregistrer de façon globale et cohérente par un clic unique sur le bouton d'action principal tout en bas : **« Enregistrer les modifications »** (`handleSaveAll`).
- **Bouton WhatsApp Express Dédié :** Le bouton vert *« Envoyer le dossier sur WhatsApp à l'artisan »* ouvre directement la messagerie WhatsApp pré-remplie et persiste l'artisan en arrière-plan, sans introduire de bouton concurrent.
- **Clôture Directe Sécurisée :** Le bouton vert *« Clôturer l'incident (Résolu) »* enregistre l'intégralité des champs saisis tout en basculant le statut à `resolu`.

### 6. Règle d'Or de Priorité aux Pannes Non Résolues & Relégation des Pannes Résolues en Bas
- **Priorité Absolue aux Pannes Actives (En Haut) :** Partout sur la plateforme (Espace Bailleur `/` et `/incidents`, Espace Locataire `/portal`, Espace Super-Admin `/admin`, sur Web, Mobile PWA et application TWA Android), les pannes non résolues (`status !== 'resolu'`, i.e. `en_attente`, `pris_en_charge`, `en_cours_reparation`) sont prioritairement positionnées **tout en haut de la liste**.
- **Relégation Immédiate des Pannes Clôturées (En Bas) :** Dès qu'une panne est marquée comme clôturée ou résolue (`status === 'resolu'`), elle bascule automatiquement **tout en bas** pour laisser place nette aux pannes en cours nécessitant une action ou un suivi d'artisan.
- **Tri Chronologique Décroissant Interne (« Du plus récent au plus vieux ») :**
  - Au sein de la section des pannes actives comme au sein de la section des pannes résolues, les tickets sont strictement ordonnés du plus récent au plus vieux via `compareIncidentsDesc`.
  - Prise en charge des horodatages précis `timestamp` (ms) et `createdAtIso`.
  - Résolution des formats de date `DD/MM/YYYY` et `DD/MM/YYYY à HH:mm`.
  - En cas d'égalité sur la même journée, départage automatique par le numéro d'incident numérique séquentiel (`INC-2026-727` vs `INC-2026-042`).
  - Toutes les fonctions d'accès (`IncidentService.getIncidents`, `getIncidentsForTenant`, `getIncidentsForLandlord`, `saveAllIncidents`) ainsi que les listes filtrées dans les composants UI appliquent systématiquement `compareIncidentsDesc`.

---

## 22. Règle d'Or de Notification & Badge Instantanés lors de la Contresignature des Baux

> **RÈGLE CRITIQUE D'INTÉGRITÉ CONTRACTUELLE & DE FLUIDITÉ MULTI-CANAUX**  
> **Dès qu'un locataire contresigne électroniquement le bail qui lui a été transmis par le bailleur (depuis son portail résidentiel `/portal`), l'événement DOIT être notifié instantanément au bailleur sur tous ses appareils (Web, Mobile PWA, TWA Android). La Cloche de notification (Header) doit afficher immédiatement l'alerte « Bail contresigné par le locataire ! » et le Menu Principal (Sidebar) doit obligatoirement marquer « 1 » (ou le nombre de baux signés non vus) sur l'élément « Baux & Contrats » (`/leases`).**

### 1. Scellement Complet & Enrichissement Métier de la Notification (`LeaseService.signLeaseByTenant`)
- Lors de la signature par le locataire :
  - Le bail passe immédiatement au statut `status: 'actif'`, `signedByTenant: true` avec horodatage certifié `tenantSignedAt`.
  - La notification `LandlordNotification` de type `'lease_signed'` est impérativement enrichie avec les identifiants complets du bailleur :
    - `landlordId` : ID unique du bailleur ou profil canonique.
    - `landlordEmail` : adresse email officielle du bailleur (`emailSentTo`).
    - `landlordPhone` : téléphone direct du bailleur.
    - `landlordName` : nom officiel du bailleur.
    - `leaseId`, `tenantName`, `unit`, `property`.
  - La notification est enregistrée via `LeaseService.addLandlordNotification` et sauvegardée localement ainsi que sur le serveur `/api/sync`.
  - Si le bail est lié à une annonce (`listingReference` ou `listingId`), celle-ci est automatiquement dépubliée et retirée du catalogue en ligne.

### 2. Visibilité Absolue dans la Cloche & Élimination des Pertes de Filtrage
- Dans `LeaseService.getLandlordNotifications(user)` :
  - La condition de filtrage pour les notifications de type `'lease_signed'`, `'lease_transmitted'`, `'lease_terminated'` et `'lease_reactivated'` est traitée de façon prioritaire et exhaustive.
  - La notification est validée si elle correspond à l'email, au téléphone, à l'identifiant du bailleur, au bail concerné, à la désignation du bien ou du locataire, ou au compte Super-Admin.
  - Interdiction absolue de perdre une notification de signature de bail suite à des délais de ré-indexation des baux.
- Dans la cloche de notification (`Header.tsx`) :
  - L'alerte `'lease_signed'` bénéficie d'un habillage vert émeraude distinctif avec un indicateur animé (`animate-pulse ring-2 ring-emerald-200`).
  - Le clic sur la notification oriente directement le bailleur vers `/leases` pour consulter le contrat scellé.

### 3. Distinction Étanche entre Badge de Rubrique (Sidebar) et Notifications de la Cloche (Header)
- **Badge de la rubrique Menu Principal (« Baux & Contrats ») :**
  - Le compteur `pendingLeasesCount` surveille les baux nécessitant une consultation ou nouvellement contresignés.
  - Lorsque le bailleur consulte la page `/leases`, ce badge de rubrique dans le menu principal est réinitialisé à 0 afin d'indiquer que la section est activement consultée.
- **Badge Numérique et Alerte dans la Cloche de Notification (Header) :**
  - **INTERDICTION FORMELLE DE VIDER OU MARQUER AUTOMATIQUEMENT LES NOTIFICATIONS DE LA CLOCHE COMME LUES LORS DE LA SIMPLE NAVIGATION OU DU CHARGEMENT D'UNE PAGE.**
  - La notification de contresignature de bail (`lease_signed`) dans la Cloche DOIT IMPÉRATIVEMENT RESTER NON LUE (`read: false`) avec son badge numérique d'alerte `(1)` bien visible sur la Cloche tant que le bailleur n'a pas explicitement :
    1. Cliqué sur la notification dans le menu déroulant de la Cloche (ce qui le redirige vers le contrat et marque cette notification comme lue),
    2. Cliqué sur le bouton officiel « Tout marquer lu » dans l'en-tête de la Cloche,
    3. Ou cliqué sur la croix de suppression individuelle de la notification.
  - Toute routine d'arrière-plan ou `refresh` de page effaçant silencieusement les notifications de la Cloche est strictement prohibée.

### 4. Diffusion Temps Réel Multi-Onglets & Multi-Appareils
- L'événement déclenche simultanément :
  - Un événement CustomEvent local `locagestion:leases_updated` et `locagestion:notifications_updated`.
  - Un message `BroadcastChannel('locagestion_realtime')` avec `{ type: 'locagestion:lease_signed', leaseId }` pour mettre à jour instantanément tous les onglets ouverts du navigateur sans rechargement.
  - Une synchronisation `/api/sync` vers le serveur pour persister les états entre le Web et le Mobile.

---

## 23. Règle d'Or de Gestion de l'Historique des Baux & Déplacement Automatique des Contrats Résiliés ou Supprimés

> **RÈGLE CRITIQUE D'ORGANISATION JURIDIQUE & D'ARCHIVAGE DU PATRIMOINE**  
> **Dans l'Espace Bailleur, tous les contrats de bail résiliés (`status: 'resilie'`), supprimés (`status: 'supprime'`), expirés (`status: 'expire'`) ou archivés (`isArchived: true`) — qu'il s'agisse des contrats antérieurs déjà existants (ex: `BAIL-2026-422`) ou de tous les contrats futurs résiliés/supprimés — DOIVENT ÊTRE AUTOMATIQUEMENT ET DÉFINITIVEMENT DÉPLACÉS DANS L'ESPACE DÉDIÉ « HISTORIQUE DE BAIL ».**  
> **La vue principale par défaut des « Baux & Contrats » (`/leases`) est strictement réservée aux baux vivants (en attente de signature ou contresignés et actifs), éliminant tout encombrement visuel des anciens dossiers clos.**

### 1. Séparation Étanche des Vues dans `/leases`
- **Vue par défaut (`filterTab = 'current'`) — « Baux en cours » :**
  - Affiche exclusivement les contrats en cours de cycle de vie : `status === 'en_attente_signature'` et `status === 'actif'`.
  - Exclut formellement tout bail dont le statut est `'resilie'`, `'supprime'`, `'expire'` ou ayant `isArchived: true`.
- **Vue dédiée (`filterTab = 'historique'` ou `/leases?tab=historique`) — « 📜 Historique de bail » :**
  - Regroupe l'intégralité des contrats résiliés, supprimés ou expirés.
  - Affiche un bandeau d'en-tête officiel certifiant l'archivage juridique permanent, la force probante et l'intégrité cryptographique SHA-256 des baux scellés.
  - Conserve l'accès intégral à toutes les pièces : Quittances de loyer émises, États des lieux contradictoires, Clichés horodatés et Contrats PDF signés.

### 2. Points d'Entrée Ergonomiques & Clairs
- **Bouton Direct Header :** Un bouton distinctif **« 📜 Historique de bail »** (avec badge numérique dynamique indiquant le nombre de baux archivés) est présent en haut de page dans `/leases`.
- **Onglet dédié dans la barre de filtre :** L'onglet *📜 Historique de bail* est accessible aux côtés des filtres *Baux en cours*, *En attente de signature* et *Baux contresignés & actifs*.
- **Épuration du Menu Principal (Sidebar) :** Afin de préserver un menu principal épuré et centré sur les modules majeurs (*Tableau de bord, Biens & Lots, Baux & Contrats, Locataires, Paiements & Reçus, Annonces & Visites, Messages*), l'accès à l'Historique de bail est exclusivement intégré dans la page `/leases` et **strictement exclu du menu principal latéral**.

### 3. Cycle de Vie, Déplacement Instantané & Réactivation en 1 Clic
- **Déplacement automatique à la résiliation :**
  - Lors de la résiliation par le bailleur (ou suite à un congé/préavis locataire), le bail est marqué `status: 'resilie'`, `isArchived: true` avec horodatage `resiliatedAt` et motif.
  - Il disparaît immédiatement de la liste des baux en cours et se positionne instantanément dans *Historique de bail*.
- **Déplacement automatique à la suppression :**
  - La suppression d'un contrat n'entraîne aucune perte de données juridiques : le bail est marqué `status: 'supprime'`, `isArchived: true` avec horodatage `deletedAt` et motif de clôture.
- **Réactivation en 1 Clic sous 30 Jours & Règle d'Or de Forclusion au-delà d'1 Mois :**
  - **Délai Maximal de Réactivation (30 jours) :** Un bail résilié ou supprimé ne peut être réactivé que pendant une période maximale de **30 jours consécutifs (1 mois)** à compter de la date effective de résiliation (`resiliatedAt` / `deletedAt`).
  - **Disparition Automatique du Bouton « Réactiver le bail » :** Dès que le délai de 30 jours est dépassé, le bouton d'action *« Réactiver le bail »* disparaît obligatoirement et définitivement de l'interface (sur `/leases` et `/tenants`).
  - **Scellement Définitif de la Résiliation :** Un badge informatif neutre *« Résiliation définitive (> 30 j) »* s'affiche à la place du bouton, certifiant que le contrat est juridiquement forclos et ne peut plus être réactivé directement (tout renouvellement ultérieur exige l'émission d'un nouveau contrat de bail conforme).
  - **Vérification Imperméable Côté Service (`canReactivateLease`) :** `LeaseService.reactivateLease` bloque systématiquement toute tentative de réactivation dont l'horodatage excède 30 jours.

### 4. Exclusion Stricte des Baux Résiliés dans l'Espace Locataire (`/portal`)
- **Interdiction des Baux Résiliés dans la Barre de Filtre des Quittances :**
  - Dans l'onglet *Mes Quittances & Reçus* (`/portal?tab=quittances`), la barre de filtre par lot (`Filtrer par bail / bailleur :`) est réservée **strictement et exclusivement aux baux vivants et actifs** (`myLeases`).
  - Aucun bail résilié, expiré ou supprimé (ex: *« Studio Meublé N° 3 (25 m²) Résilié »*) ne doit apparaître parmi les filtres de quittances.
  - Si le locataire ne détient qu'un seul bail actif, la barre de sélection multi-baux se masque automatiquement pour ne pas encombrer l'écran.
- **Isolement Intégral dans l'Onglet Historique :**
  - Tout contrat résilié, ainsi que ses états des lieux de sortie et photos contradictoires, est consigné exclusivement dans l'onglet dédié **« Historique des Baux »** (`/portal?tab=historique`).

---

## 24. Règle d'Or de Fonctionnement Universel de la Cloche de Notification & Signal Sonore Instantané sur Toute la Plateforme

> **RÈGLE CRITIQUE D'ALERTABILITÉ EN TEMPS RÉEL, DE RÉACTIVITÉ ET D'EXPÉRIENCE AUDIO-TACTILE**  
> **La Cloche de notification (Header) et l'ensemble du système d'alerte DOIVENT fonctionner de manière infaillible, instantanée et synchrone dans TOUS les espaces (Bailleur, Locataire, Démarcheur, Administration) sur l'ensemble des terminaux (Web Desktop, Mobile PWA, TWA Android).**  
> **TOUTE notification déclenchée ou reçue sur la plateforme (message direct, signalement de panne, contresignature de bail, déclaration de loyer, quittance émise, relance, notification d'action) DOIT OBLIGATOIREMENT émettre un carillon sonore cristallin et moderne (`SoundService`), accompagné d'une vibration haptique sur smartphone.**

### 1. Infaillibilité & Zéro Blocage de la Cloche Bailleur (`LeaseService.getLandlordNotifications`)
- **Élimination définitive des erreurs de TDZ (Temporal Dead Zone) :** Toutes les variables de synchronisation (notamment `needsSave`) doivent être impérativement déclarées et initialisées au tout début des blocs de lecture pour éviter tout `ReferenceError` silencieux qui viderait le tableau des notifications.
- **Transparence et non-occultation des alertes :** Les notifications destinées au bailleur ne doivent jamais être masquées par des filtres trop stricts. Si un compte bailleur est nouveau, officiel ou n'a pas encore de baux rattachés, ses notifications générales, d'interventions, d'annonces ou de baux lui sont obligatoirement restituées.
- **Popover universellement ancré :** Le menu déroulant de la cloche dans `Header.tsx` utilise un positionnement absolu (`absolute top-full right-0 mt-2 z-50`) garantissant une ouverture immédiate, sans décalage hors de l'écran ni blocage de superposition sur écran tactile mobile.
- **Gestion tactile hybride :** La détection de fermeture au clic extérieur écoute simultanément les événements de souris (`mousedown`) et tactiles (`touchstart`) pour une réactivité immédiate sans latence.

### 2. Moteur Audio & Haptique Universel (`SoundService`)
- **Synthèse Web Audio API 100 % Autonome :**
  - Zéro dépendance réseau et zéro latence de chargement de fichier.
  - Génération en temps réel d'un carillon harmonique à double fréquence : Note 1 d'appel (G5 / 784 Hz) suivie de la résonance principale cristalline (C6 / 1046.5 Hz avec harmonique E6 / 2093 Hz) avec rampe d'atténuation exponentielle douce.
- **Fallback Audio Statique & Hors-ligne :**
  - Présence permanente du fichier binaire audio de secours `public/sounds/notification.wav` (15 Ko) servi localement en cas de blocage d'AudioContext.
- **Déverrouillage Autoplay Transparent :**
  - Écouteurs discrets au premier contact utilisateur (`click`, `touchstart`, `keydown`) pour débloquer immédiatement le contexte audio sans message intrusif.
- **Rétroaction Tactile Smartphone :**
  - Déclenchement automatique de `navigator.vibrate([60, 30, 60])` pour un retour physique immédiat en poche ou en main.
- **Débouchage & Anti-Cacophonie :**
  - Seuil minimal de 200ms entre deux déclenchements sonores évitant toute saturation en cas de flux d'alertes simultanées.

### 3. Couverture Exhaustive sur Tous les Événements de la Plateforme
Le son et la notification de cloche sont impérativement déclenchés lors de :
1. **Nouveau message de discussion :** Envoi ou réception d'un message dans `/messages` (`ConversationService`).
2. **Pannes & Interventions :** Déclaration d'un incident par un locataire (`IncidentService` / `addLandlordNotification`).
3. **Signature de contrat de bail :** Contresignature électronique par le locataire (`signLeaseByTenant`).
4. **Paiements & Encaissements :** Déclaration de loyer par Mobile Money / Virement ou validation de quittance.
5. **Relances & Congés :** Émission ou réponse à un préavis de départ ou relance d'impayé.
6. **Mises à jour temps réel multi-appareils :** Synchronisation `BroadcastChannel('locagestion_realtime')` augmentant le compteur d'alertes non lues.
7. **Actions utilisateur & Toasts :** Sauvegardes, publications d'annonces et modifications (`notifyAction`).

---

## 25. Règle d'Or d'Intégrité Absolue des Montants de Loyer & Exclusion Stricte du Mode Test pour les Locataires

> **RÈGLE CRITIQUE DE FIDÉLITÉ FINANCIÈRE, DE SÉCURITÉ DES TRANSACTIONS ET DE PRÉVENTION DES FRAUDES**  
> **Tout paiement de loyer exécuté par un locataire sur la plateforme (Web, Mobile PWA, TWA Android) via Mobile Money (FedaPay) DOIT DÉBITER STRICTEMENT ET EXCLUSIVEMENT LE MONTANT CONTRACTUEL DU BAIL (`lease.rent`).**  
> **LE MODE TEST À 100 FCFA EST TOTALEMENT INTERDIT PAR DÉFAUT (`isTestLive100F = false`) ET FORMELLEMENT INVISIBLE POUR TOUT LOCATAIRE EN PRODUCTION.**

### 1. Strict Prélèvement du Montant Contractuel du Bail (`lease.rent`)
- Lorsqu'un locataire clique sur « Payer par Mobile Money (FedaPay) » — que ce soit depuis le tableau de bord d'accueil (`/portal`), l'onglet des Baux & Contrats, une relance de loyer reçue ou une mise en demeure formelle —, le système résout obligatoirement le bail actif correspondant et retient son montant de loyer contractuel exact (ex: **35 000 FCFA** pour le bail `BAIL-2026-483` de DJIGLA).
- Le panier de paiement détaille avec une transparence absolue :
  - **Loyer contractuel :** Montant exact en FCFA issu du bail (`effectiveRentAmount = lease.rent`).
  - **Frais opérateur Mobile Money (~2%) :** Frais marchands FedaPay pris en charge par le locataire.
  - **Total débité du compte :** Somme mathématique exacte (ex: `35 000 FCFA + 700 FCFA = 35 700 FCFA`).
  - **Reversement garanti au bailleur (98%) & Commission de service (2%) :** Ventilation selon la formule souscrite.

### 2. Exclusion Stricte du Mode Test 100 FCFA pour les Utilisateurs Locataires
- L'état `isTestLive100F` est **toujours initialisé à `false`**.
- À chaque réouverture du modal de paiement ou changement de bail, `isTestLive100F` est impérativement réinitialisé à `false`.
- Le commutateur « Test Réel Live à 100 FCFA » est strictement réservé au diagnostic technique du **Super-Admin** (`currentUser?.role === 'admin'`). Il ne doit **JAMAIS** être affiché à un locataire (`role: 'locataire'`) ni à un bailleur (`role: 'bailleur'`).
- Aucun locataire ne peut être débité de 100 FCFA ou déclencher une quittance officielle d'un mois de loyer complet contre un règlement de test de 100 FCFA.

### 3. Suppression de Toute Confusion de Compte & Affichage Officiel Universel
- L'en-tête du guichet de paiement ne doit afficher aucun nom de marchand interne ou de société tierce (interdiction formelle d'afficher « COMPTE LIVE MONROY AG » aux utilisateurs).
- L'en-tête affiche de manière officielle et rassurante :
  - Badge vert : **« Guichet Officiel Sécurisé »** avec pastille pulsante verte.
  - Mention : **« • Passerelle FedaPay Agréée BCEAO »**.
  - Titre principal : **« Règlement de Loyer Sécurisé »**.

### 4. Pré-remplissage Infaillible des Coordonnées du Locataire Débiteur
- Le numéro de téléphone Mobile Money (`payerPhone`) et l'indicatif pays (`countryCode`) sont automatiquement extraits et pré-remplis à partir du compte authentifié du locataire (`tenantUser.phone` ou `lease.tenantPhone`).
- Les données clients transmises à l'API FedaPay (`customer.firstname`, `customer.lastname`, `customer.email`, `customer.phone`) reflètent fidèlement l'identité du locataire signataire du bail.

### 5. Bouton d'Action Primaire Accueil Locataire : « Payer le loyer »
- Sur le tableau de bord d'accueil du locataire (`/portal`), le bouton d'action principal du bandeau de bienvenue est impérativement **« Payer le loyer »** (icône `CreditCard`).
- Un simple clic sur ce bouton déclenche et ouvre directement le guichet officiel de règlement Mobile Money (`openFedaPayModalForLease`) pour le bail actif du locataire avec prise en compte instantanée du montant exact du loyer contractuel.
- L'option de déclaration de règlement manuel (espèces ou virement bancaire) reste disponible via un lien dédié dans le modal de paiement ainsi que dans l'onglet des quittances et le détail des baux.

### 6. Interdiction Absolue de Toute Validation Fantôme, Auto-Validation de Secours ou Émission Indue de Quittance
- **Zéro Auto-Validation en Fallback :** Interdiction stricte et absolue d'appeler `finalizePayment` ou `processDirectPayment` dans un bloc `catch`, `else` ou de temporisation réseau. Si la passerelle FedaPay échoue ou ne renvoie pas d'URL, l'opération est avortée avec message d'erreur et aucun paiement n'est consigné.
- **Suppression des Boutons de Complaisance :** Interdiction totale d'afficher un bouton permettant d'émettre une quittance sans vérification réelle (suppression définitive de tout raccourci du type « Confirmer et émettre la quittance sans attendre »).
- **Interdiction de Hardcoder le Succès dans l'URL :** Le `callback_url` FedaPay ne doit JAMAIS contenir `fedapay_ref=success` ou `status=approved`. Il redirige vers un identifiant de contrôle neutre (`fedapay_rent_check=1&lease_id=...`).
- **Contrôle Cryptographique & API Serveur Obligatoire (`action: 'verify'`) :** Tout retour de transaction est intercepté par le contrôleur global `FedaPayReturnHandler`. Seule une réponse officielle de l'API FedaPay avec `status === 'approved'` et un montant conforme au loyer autorise le débit et l'émission de la quittance scellée avec QR Code.
- **Traitement Immédiat de l'Annulation Locataire :** Dès que le statut FedaPay est `canceled` ou `declined`, le système interrompt instantanément les vérifications, affiche une notification claire (*« ⚠️ Règlement annulé. Aucun débit n’a été prélevé sur votre compte Mobile Money et aucune quittance n’a été émise. »*), réinitialise le modal sur l'écran initial et ne délivre strictement aucune quittance.

### 7. Clarté Mathématique des Montants & Double Bouton d'Action (Mobile Money / Espèces Orange)
- **Normalité & Exactitude Mathématique des Montants :**
  - **Loyer contractuel :** Le montant de base est strictement celui stipulé au bail (ex: 25 000 FCFA pour le Lot 1).
  - **Frais opérateur Mobile Money (~2%) :** Frais marchands de la passerelle (MTN, Moov, Wave, Orange) supportés par le locataire (+500 FCFA).
  - **Total débité du compte :** Somme intégrale prélevée sur le compte Mobile Money du locataire (25 500 FCFA).
  - **Ventilation Formule Sérénité :** Reversement net garanti au bailleur (98% = 24 500 FCFA) et commission de service LOCAGESTION (2% = 500 FCFA). En Formule Pro (5 000 FCFA/mois souscrit par le bailleur), le reversement bailleur est de 100% (25 000 FCFA) et la commission plateforme est de 0 FCFA. Ces montants sont 100% normaux, transparents et conformes aux clauses financières de la plateforme.
- **Pied de Page du Guichet Épuré & Focalisé :**
  - **Bouton Mobile Money (Rose/Brand) :** Bouton principal `Valider & Payer {total} FCFA` (dégradé rose `from-brand-500 to-brand-600`), ouvrant la passerelle FedaPay.
  - **Suppression du Bouton Espèces / Virement :** Le bouton orange a été retiré du modal pour focaliser l'action à 100% sur le règlement électronique sécurisé Mobile Money, sans friction ni confusion.
  - **Bouton Annuler :** Bouton neutre à gauche permettant de refermer le modal sans aucune action.

---

## 26. Règle d'Or de Sélection Exhaustive Multi-Pays & Multi-Villes dans la Création de Baux

> **RÈGLE FONDAMENTALE D'ACCESSIBILITÉ TERRITORIALE, DE PRÉCISION GÉOGRAPHIQUE ET DE CONFORMITÉ MULTI-PAYS**  
> **Lors de la création d'un nouveau bail (`/leases/new`), particulièrement en mode « Saisie libre & directe », l'utilisateur doit pouvoir sélectionner n'importe lequel des 14 pays membres (UEMOA / CEMAC) et accéder instantanément à l'ensemble des villes et communes associées (notamment Allada, Abomey-Calavi et les 77 communes du Bénin), avec repli élégant de saisie libre pour toute localité spécifique.**

### 1. Sélecteur de Pays Dynamique & Synchronisation Juridique Immédiate
- Dans le formulaire de saisie directe (`/leases/new`), un champ proéminent **« Pays du bien »** avec drapeau national permet de sélectionner le pays de situation de l'immeuble parmi le dictionnaire exhaustif `COUNTRIES_CITIES` (Bénin, Côte d'Ivoire, Sénégal, Togo, Cameroun, Burkina Faso, Mali, Niger, Gabon, Congo, Centrafrique, Guinée-Bissau, Guinée Équatoriale, Tchad).
- La modification du pays adapte instantanément :
  - La législation d'ordre public applicable (`activeLaw: CountryTenancyLaw = resolveCountryTenancyLaw(...)`).
  - La monnaie contractuelle (Franc CFA XOF ou XAF).
  - Les plafonds légaux de caution et d'avance (ex: 3 mois au Bénin selon la Loi 2018-12, 2 mois en Côte d'Ivoire selon la Loi 2019-576).
  - La juridiction compétente en cas de litige.

### 2. Catalogue de Villes Exhaustif & Moteur de Recherche Prédictif (`CitySearchCombobox`)
- **Éradication des Menus `<select>` Statiques Interminables :** Sur l'ensemble de la plateforme, le choix de ville ne se fait plus via des menus déroulants rigides à défilement fastidieux (77 communes au Bénin). Il est propulsé universellement par le composant moderne **`CitySearchCombobox`**.
- **Recherche Instantanée & Tolérance aux Accents :** L'utilisateur tape simplement les premières lettres (ex: *« all »* pour Allada, *« cot »* pour Cotonou, *« calavi »* pour Abomey-Calavi) : les suggestions se filtrent en temps réel avec mise en avant visuelle, navigation clavier (Flèches Haut/Bas, Entrée, Échap) et pastille de comptage des résultats.
- **Déploiement Universel sur Toute la Plateforme :**
  1. **Création de baux (`/leases/new`) :** Saisie directe fluide du lieu du bien.
  2. **Portail Annonces & Feed (`/listings`) :** Filtrage instantané des logements par ville ou « Toutes les villes ».
  3. **Guichet de Recherche Globale (`GlobalSearchModal`) :** Recherche multi-critères rapide accessible depuis la loupe header.
  4. **Patrimoine Bailleur (`NewPropertyModal`) :** Ajout de résidences et immeubles au catalogue.
  5. **Console de Publication (`PublishListingModal`) :** Mandats et annonces bailleurs/démarcheurs.
  6. **Gestion de Profil (`UserProfileModal`) :** Modification de la ville de résidence.
  7. **Onboarding & Inscription (`/auth/register`) :** Sélection dynamique de la ville d'établissement.

### 3. Option de Saisie Libre pour Localités Spécifiques (`allowCustom`)
- Lorsque le mode personnalisé est activé (`allowCustom={true}`), si le terme tapé par l'utilisateur ne figure pas dans le catalogue officiel (ex: village, arrondissement rural, hameau particulier), une option interactive s'affiche automatiquement :  
  `✍️ Utiliser "[Nom saisi]" (Saisie libre)...`
- Un simple clic ou appui sur Entrée valide immédiatement le nom de cette localité spécifique sans bloquer l'enregistrement.

---

## 27. Règle d'Or d'Intégration Vidéo dans les États des Lieux (EDL Contradictoire)

> **RÈGLE D'INVIOLABILITÉ PROBATOIRE, D'IMMUTABILITÉ TECHNIQUE ET DE RICHESSE MÉDIATIQUE**  
> **L'état des lieux contradictoire (EDL d'entrée et de sortie) prend en charge nativement l'annexion d'enregistrements vidéo haute définition en complément des photographies horodatées, avec stockage résilient sous IndexedDB pour éliminer tout risque de dépassement de quota du navigateur (`localStorage`), lecteur vidéo intégré et mention certifiée au procès-verbal officiel PDF.**

### 1. Formats Vidéo Supportés & Double Mode d'Annexion
- **Fichier Vidéo Local :** Prise en charge native des fichiers MP4, MOV, WebM, MKV jusqu'à 120 Mo par clip. Le bailleur ou locataire peut filmer directement depuis son smartphone ou importer un fichier depuis sa galerie.
- **Lien Vidéo Externe Cloud :** Possibilité d'annexer une vidéo hébergée sur Google Drive, YouTube, Loom, Vimeo ou stockage cloud via un modal dédié `isLinkModalOpen`.
- **Visite Complète & Visite par Pièce :** Les vidéos peuvent être taguées `Vue d’ensemble / Visite complète`, `Salon / Séjour`, `Chambre principale`, `Cuisine`, `Salle d'eau`, `Compteurs & Clés`, etc.

### 2. Stockage Résilient sous IndexedDB (`InspectionVideoStorage`)
- Les vidéos locales sont stockées sous IndexedDB (`locagestion_media_db`, store `inspection_videos`) afin de préserver l'espace restreint du `localStorage` (limité à 5–10 Mo selon les navigateurs) et d'empêcher toute exception `QuotaExceededError`.
- La persistance des vidéos survit aux rafraîchissements de page, réouvertures de session et déconnexions.

### 3. Visibilité Bilatérale Bailleur & Locataire
- **Espace Bailleur (`/leases`, `/leases/new`) :** Enregistrement, modification du titre, choix de la pièce, lecture et suppression des clips vidéo.
- **Espace Locataire (`/portal?tab=edl`) :** Consultation en lecture seule certifiée, visionnage des vidéos et vérification contradictoire des preuves avant contresignature ou lors de la restitution du dépôt de garantie.

### 4. Mention Juridique au Procès-Verbal Officiel PDF
- Le générateur de procès-verbal `generateInspectionPDF` intègre formellement dans le constat contradictoire le décompte certifié des photographies et enregistrements vidéo annexés :  
  *« • Pièces probatoires numériques : X photographie(s) horodatée(s) et Y vidéo(s) d'inspection certifiées conformes au dossier. »*

---

## 28. Règle d'Or de Numérisation & Consultation Pérenne des Pièces d'Identité du Locataire

> **RÈGLE D'ORDRE PUBLIC PROBATOIRE, D'ÉCONOMIE DE DONNÉES & D'ACCESSIBILITÉ BILATÉRALE PERMANENTE**  
> **Lors de la création d'un contrat de bail (Étape 2 : Identité du Locataire Titulaire), le bailleur peut annexer directement des photographies ou captures des pièces officielles d'identité du preneur (CIP / CNI Recto & Verso, Passeport Biométrique, Attestation IFU, Permis, Justificatif de domicile). Ces pièces sont compressées côté client par Canvas pour préserver l'espace de stockage sans altérer la netteté des mentions légales, scellées au bail (`Lease.identityDocuments`) et consultables à tout moment après signature sur toute la plateforme.**

### 1. Annexion Directe à l'Étape 2 du Nouveau Bail (`/leases/new`)
- **Prise de vue directe & Import de fichiers :** Prise en charge native de la caméra smartphone (`capture="environment"`) et de la galerie/fichiers d'ordinateur pour numériser instantanément les documents d'identité physiques.
- **Compression Canvas Intelligente :** Redimensionnement adaptatif automatique (max 1600px de côté, qualité JPEG 0.85) réduisant un cliché lourd de 5 à 10 Mo en un fichier net et ultraléger d'environ 100 à 150 Ko.
- **Presets & Catégorisation Officielle :** Types pré-remplis pour l'Afrique francophone (CIP / CNI Recto, CIP / CNI Verso, Passeport Biométrique, Attestation IFU, Permis de Conduire, Justificatif de Domicile) avec étiquette personnalisable.
- **Récapitulatif & Prévisualisation Étape 5 :** Carte dédiée des pièces d'identité annexées avec vignettes cliquables et visionneuse Lightbox plein écran.

### 2. Consultation Permanente après Signature Bilatérale
- **Espace Bailleur (`/leases`) :** Bouton `[🪪 Pièces d'identité (X)]` sur chaque carte de bail actif ou en attente, ouvrant le modal complet `TenantIdentityModal` permettant de visionner, télécharger, ajouter ou actualiser les pièces justificatives scellées.
- **Espace Locataire / Résident (`/portal?tab=bail`) :** Sous-onglet dédié `Pièces d'Identité (X)` et bloc visuel interactif dans *Mon Bail & Contrat*, permettant au preneur de consulter à tout instant ses pièces scellées en haute résolution avec visionneuse plein écran certifiée.
- **Gestion des Locataires (`/tenants`) :** Remplacement de la simple mention textuelle par un bloc interactif affichant le décompte exact, les vignettes d'aperçu et l'accès direct aux pièces scellées pour le locataire sélectionné.
- **Persistance & Synchronisation :** Les pièces d'identité scellées voyagent avec le contrat de bail, sont sauvegardées dans `LeaseService` et automatiquement synchronisées lors de la transmission du bail au locataire.

---

## 29. Règle d'Or d'Intégrité Complète du Bailleur & Mentions Légales dans les Contrats de Bail

> **RÈGLE DE CERTITUDE JURIDIQUE, DE TRANSPARENCE CONTRACTUELLE & D'EXCLUSION DES LIBELLÉS ANONYMES**  
> **Dans tous les contrats de bail officiels générés sur la plateforme (PDF A4 vectoriel, prévisualisations, contresignature électronique bilatérale), le cadre supérieur gauche « 1. LE BAILLEUR (PROPRIÉTAIRE) » doit impérativement afficher en première ligne et en caractères gras l'identité nominative certifiée du bailleur (ex: `M./Mme VOGLOSSOU JOHANE`) avec ses coordonnées de contact directes (téléphone, email), son Numéro d'Identifiant Fiscal Unique certifié (`0202463564916`), son adresse géographique et sa juridiction de compétence. L'utilisation d'un libellé générique impersonnel (« Le Bailleur Propriétaire » ou « Bailleur enregistré sur LOCAGESTION » sans nom) est strictement et universellement prohibée.**

### 1. Mentions Obligatoires dans le Cadre Bailleur (Cadre 1 du Contrat PDF)
Le bloc `1. LE BAILLEUR (PROPRIÉTAIRE)` comporte obligatoirement et symétriquement au bloc preneur les lignes légales suivantes :
1. **Identité Civile ou Dénomination Sociale :** `M./Mme ${landlordName}` en gras et typographie contrastée (ex: `M./Mme VOGLOSSOU JOHANE`).
2. **Contacts Directs :** Numéro de téléphone officiel et adresse électronique (`Tél : ${landlordPhone} • ${landlordEmail}`).
3. **Identifiant Fiscal Unique (IFU) Officiel :** Numéro IFU certifié délivré par l'Administration Fiscale (DGI / ANDF), avec pour le bailleur canonique de référence l'IFU scellé : `0202463564916`.
4. **Adresse Géographique :** Situation géographique de résidence ou siège de gestion (`Adresse : ${landlordAddress}`).
5. **Qualité Juridique :** Titre légal certifié (`Qualité : Bailleur Propriétaire certifié SHA-256`).
6. **Juridiction Applicable :** Compétence territoriale en fonction de la situation de l'immeuble (`Juridiction : Zone UEMOA & CEMAC (Bénin)`).

### 2. Répercussion dans le Bloc de Signature Électronique
- Dans la section finale *Attestation de contresignature électronique (Horodatage légal)*, le bloc de signature du bailleur mentionne expressément le nom complet du propriétaire (`${landlordName} — Bailleur` et `Certifié conforme par ${landlordName}`) pour garantir l'opposabilité juridique pleine et entière du contrat scellé.

### 3. Résolution Automatique Résiliente (Zéro Écran Anonyme)
- Le moteur de génération PDF `generateLeasePDF` met en œuvre un quadruple niveau de résolution :
  1. Les propriétés explicites passées par le composant appelant (`landlordName`, `landlordPhone`, `landlordEmail`, `landlordIfu`, `landlordAddress`).
  2. La lecture du contrat scellé dans le magasin local de baux (`LeaseService` / `localStorage`).
  3. Les informations du profil utilisateur connecté (`AuthService.getCurrentUser()`).
  4. Le profil canonique scellé de référence (`VOGLOSSOU JOHANE`, `+229 01 95 44 44 30`, `jobovog@gmail.com`, `0202463564916`, `Haie Vive, Cotonou, Bénin`).

---

## 30. Règle d'Or de Transparence Financière Intégrale des Contrats de Bail (Caution Électricité / Compteurs)

> **RÈGLE DE CLARTÉ PÉCUNIAIRE, D'ÉQUITÉ CONTRACTUELLE ET D'EXHAUSTIVITÉ FINANCIÈRE**  
> **Le montant de la caution électricité ou de raccordement aux compteurs (Cash Power SBEE, CIE, Senelec, etc.) convenu lors de la rédaction d'un bail constitue un engagement financier direct et effectif acquitté par le preneur à son entrée dans les lieux. Ce montant doit obligatoirement être spécifié dans les « CONDITIONS FINANCIÈRES STRICTES (FCFA) » du contrat de bail officiel PDF et sur l'ensemble des modules applicatifs de la plateforme.**

### 1. Présence Impérative dans le Contrat PDF A4 Vectoriel
- Sous la section `CONDITIONS FINANCIÈRES STRICTES (FCFA)`, en plus du loyer mensuel principal et du dépôt de garantie (caution locative légale), figure formellement la ligne :  
  `• Caution Électricité / Compteurs : [Montant] FCFA` (ex: `25 000 FCFA` pour le bail `BAIL-2026-762`).
- Lorsque le bail ne comporte pas de caution d'énergie particulière, cette ligne est omise ou mentionnée à 0 FCFA sans altérer les autres dispositions.

### 2. Visibilité Universelle sur les Espaces et Interfaces
1. **Édition & Création de Bail (`/leases/new`) :** Champ dédié de saisie de la caution électricité avec calcul automatique dans le total exigible à l'entrée.
2. **Tableau de Bord & Fiches Baux (`/leases`) :** Badge visuel `⚡ Caution Élec : [Montant] FCFA` sur la carte du contrat en attente de contresignature et actif.
3. **Portail Résidentiel / Locataire (`/portal?tab=bail`) :** Affichage dans la fiche contractuelle, dans l'onglet *Conditions Financières*, et dans le récapitulatif avant contresignature.
4. **Modal de Signature & Contresignature (`TenantSignLeaseModal`) :** Présentation claire du montant de la caution électricité parmi les obligations financières scellées lors de la signature tactile.
5. **Gestion du Patrimoine & Locataires (`/tenants`) :** Intégration de la caution électricité dans la fiche locataire détaillée et l'historique financier de l'occupant.

### 3. Saisie Libre & Champ Vierge du Loyer Mensuel Principal (`/leases/new`)
- Lors de la rédaction d'un nouveau contrat de bail dans l'assistant de création (`/leases/new`), le champ du **Loyer mensuel principal (FCFA)** doit obligatoirement demeurer **strictement vierge et vide par défaut (`monthlyRent = ''`)**.
- Il est formellement interdit d'injecter un montant pré-rempli par défaut (tel que 25 000 FCFA issu du premier lot vacant du patrimoine) à l'initialisation ou lors de la sélection d'un bien/lot, afin de laisser le champ entièrement libre au bailleur pour renseigner lui-même le loyer exact convenu.

---

## 31. Règle d'Or d'Ergonomie Mobile & Élimination des Bruits Sonores Intempestifs sur le Dashboard

> **RÈGLE DE CONFORT VISUEL MOBILE, DE DISCRÉTION AUDITIVE ET DE FLUIDITÉ TACTILE**  
> **Sur les terminaux mobiles et écrans de taille réduite, l'en-tête financier et les indicateurs clés du tableau de bord bailleur sont agencés selon une ergonomie compacte haute lisibilité sans défilement excessif. Tout clic exploratoire sur un indicateur financier doit agir avec fluidité et discrétion sans émettre de signal sonore strident ni afficher de notification modale d'alerte disruptive.**

### 1. Agencement Compact & Lisibilité des Indicateurs Clés (StatCards)
- **Grille 2x2 en Pastilles Modernes :** Les quatre indicateurs essentiels (*Loyers Encaissés*, *Dépenses & Travaux*, *Loyer Moyen / Lot*, *Résultat Net*) sont structurés sur smartphone en une matrice 2x2 ergonomique.
- **Intitulés Complets & Zéro Débordement :** Les textes (*Loyers Encaissés*, *Dépenses & Travaux*, etc.) sont dimensionnés pour être lisibles dans leur intégralité sans troncature indésirable.
- **Anneau de Recouvrement Adaptatif :** La jauge circulaire de recouvrement mensuel est calibrée à 50 % de sa dimension d'origine sur mobile pour préserver la visibilité immédiate des actions prioritaires sans masquer le contenu sous la ligne de pliage.

### 2. Discrétion Auditive & Remplacement des Pop-ups Intempestives
- Le clic sur la carte *Loyers Encaissés* ou toute autre StatCard applique instantanément le filtre d'affichage correspondant (ex: activation du filtre des loyers soldés dans la liste) ou oriente vers les opérations associées avec une animation douce.
- Il est formellement interdit de déclencher un signal sonore strident ou d'afficher une fenêtre surgissante intrusive (« Enregistrement validé ! ») lors d'une simple consultation ou d'un filtrage du tableau de bord. Les alertes sonores et modales de succès restent strictement réservées aux opérations effectives d'écriture (enregistrement réussi d'un nouveau loyer, encaissement confirmé, signature de contrat).

---

## 32. Règle d'Or de Fidélité Géographique Absolue & Prohibition Stricte des Localisations Fictives ou Forcées

> **RÈGLE D'INTÉGRITÉ TERRITORIALE, DE PRÉCISION CADASTRALE ET DE RESPECT STRICT DE LA LOCALITÉ DU BIEN**  
> **La localisation géographique du logement loué (Ville/Commune, Quartier, Repère local, Adresse exacte) saisie par le bailleur lors de la rédaction d'un bail ou issue du catalogue d'annonces est inviolable et sacrée. Il est formellement et universellement prohibé d'injecter des valeurs de localisation par défaut ou de repli arbitraires (telles que `'Haie Vive, Cotonou, Bénin'`) dans les contrats PDF officiels, les récapitulatifs contractuels, le portail résidentiel ou les bases de données lorsque le logement est situé dans une autre localité (ex: Allada, Abomey-Calavi, Porto-Novo, Parakou, etc.).**

### 1. Transmission Obligatoire & Exhaustive de la Localisation
- Tous les flux d'émission, de consultation et de téléchargement de contrat de bail (`handleDownloadLeasePDF`, `generateLeasePDF`, `/portal`, `/tenants`, `/leases/new`) doivent impérativement transmettre l'intégralité des attributs de localisation :  
  `propertyLocation`, `propertyAddress`, `propertyCity`, `country` et `countryName`.
- Lors de la création d'un bail (`/leases/new`), les sélections de l'utilisateur (ex: ville manuelle `Allada`, quartier/adresse `Quartier Donou/Wakpleta`) sont directement et fidèlement scellées dans `propertyLocation: "Allada, Quartier Donou/Wakpleta, Bénin"`. L'injection aveugle de quartiers par défaut sans rapport avec la saisie est bannie.

### 2. Résolution Résiliente Sans Fallback Fictif
- Dans le moteur de génération de PDF officiels `generateLeasePDF` ([pdf-download.ts](file:///Users/MAC/Desktop/LOCAGESTION/src/lib/export/pdf-download.ts)), la localisation du bien loué est résolue selon l'ordre strict :
  1. `data.propertyLocation` explicite.
  2. Concaténation de `[data.propertyAddress, data.propertyCity, data.countryName || data.country]`.
  3. Lecture directe du contrat scellé dans le magasin de données local (`LeaseService` / `localStorage`).
  4. Si aucune adresse détaillée n'a été saisie, mention fidèle de l'intitulé du bien et du pays réel (`[data.propertyName, data.countryName || 'Bénin'].join(', ')`).
- **Interdiction Formelle :** Le recours à un fallback codé en dur vers une localité tierce (ex: `'Haie Vive, Cotonou, Bénin'`) est strictement proscrit.

### 3. Cas Officiel Scellé du Bail `BAIL-2026-762` (Olouwatoyin Richard ODJE)
- Le contrat officiel `BAIL-2026-762` relatif au logement *Chambre salon sanitaire avec couloir* attribué à M./Mme Olouwatoyin Richard ODJE a pour localisation contractuelle scellée et inaltérable :  
  **Allada, Quartier Donou/Wakpleta, Bénin**  
  - Ville : **Allada**
  - Quartier : **Donou/Wakpleta**
  - Adresse : **Quartier Donou/Wakpleta, Allada, Bénin**
  - Pays : **Bénin**
  - Bailleur : **VOGLOSSOU JOHANE** (IFU `0202463564916`)
  - Loyer : **25 000 FCFA**
  - Caution légale : **75 000 FCFA**
  - Caution Électricité / Compteurs : **25 000 FCFA**

---

## 33. Règle d'Or d'Affichage Intégral du Contact d'Urgence du Preneur dans les Contrats de Bail

> **RÈGLE D'ORDRE PUBLIC DE SÉCURITÉ CIVILE, DE TRAÇABILITÉ DES PERSONNES ET D'EXHAUSTIVITÉ CONTRACTUELLE**  
> **La personne à contacter en cas d'urgence déclarée par ou pour le locataire lors de la création d'un contrat de bail (Étape 2 : Nom complet, Numéro de téléphone d'urgence et Lien de parenté / relation) constitue une mention contractuelle essentielle de sécurité des biens et des personnes. Cette identité doit obligatoirement être retranscrite de façon exhaustive et explicite dans le Cadre 2 (« 2. LE PRENEUR (LOCATAIRE) ») du contrat officiel PDF et sur toutes les interfaces de consultation. L'affichage d'un libellé évasif ou anonyme (« Urgence : Proche déclaré » sans nom ni numéro) est formellement proscrit.**

### 1. Mentions Obligatoires dans le Cadre Preneur (Cadre 2 du Contrat PDF)
Dans le bloc `2. LE PRENEUR (LOCATAIRE)`, la ligne relative au contact d'urgence est obligatoirement formatée comme suit :
`Urgence : ${emergencyContactName} (Tél: ${emergencyContactPhone} • ${emergencyContactRelation})`  
*(Exemple scellé : `Urgence : ODJE Joseph (Tél: +229 01 66 68 06 88 • Proche / Famille)`)*.

### 2. Transmission Systématique dans Tous les Flux Applicatifs
- Tous les déclencheurs de génération de contrat PDF (`generateLeasePDF`, `handleDownloadLeasePDF` dans `/leases`, `/portal`, `/tenants`, `/leases/new`) doivent impérativement propager les trois variables :
  - `emergencyContactName`
  - `emergencyContactPhone`
  - `emergencyContactRelation`
- En cas d'omission ponctuelle dans les paramètres d'appel d'un composant, le moteur `generateLeasePDF` interroge automatiquement le bail scellé dans le stockage local (`LeaseService` / `localStorage`) pour restituer le contact d'urgence effectivement enregistré lors de la souscription.

### 3. Cas Particulier Scellé du Bail `BAIL-2026-762` (Olouwatoyin Richard ODJE)
- Le contrat `BAIL-2026-762` en attente de contresignature comporte formellement le contact d'urgence scellé suivant :
  - **Nom du contact :** `ODJE Joseph`
  - **Téléphone direct :** `+229 01 66 68 06 88` (ou `01 66 68 06 88`)
  - **Lien de parenté / Relation :** `Proche / Famille`
  - **Mention PDF :** `Urgence : ODJE Joseph (Tél: +229 01 66 68 06 88 • Proche / Famille)`

---

## 34. Règle d'Or de Conformité Juridique Républicaine du Bail Béninois (Loi n° 2022-30 & Arrêté du 22 juin 2022)

> **RÈGLE D'ORDRE PUBLIC, DE SOUVERAINETÉ LÉGISLATIVE ET D'ACTUALISATION DES CLAUSES JURIDIQUES DU BAIL EN RÉPUBLIQUE DU BÉNIN**  
> **En République du Bénin, le régime juridique régissant les contrats de bail à usage d'habitation est impérativement et exclusivement fondé sur l'Arrêté n° 0120/MCVDD/DC/SGM/DGHC/DCLR/SLR/SA du 22 juin 2022 instituant le contrat type de bail, complété par la Loi n° 2022-30 du 20 décembre 2022 fixant le régime juridique du bail à usage d'habitation. Toutes les interfaces de création de bail, les récapitulatifs contractuels, les fiches de baux et les contrats officiels PDF générés doivent intégrer textuellement cette formule juridique exacte et ne plus faire référence de façon isolée ou périmée à l'ancienne loi 2018-12.**

### 1. Formule Juridique Sacrée & Obligatoire dans les Clauses du Contrat
Le cadre juridique du contrat officiel de bail d'habitation au Bénin doit obligatoirement débuter par la mention légale intégrale :  
> *"Au Bénin, le contrat type de bail à usage d'habitation a été institué par l'Arrêté n° 0120/MCVDD/DC/SGM/DGHC/DCLR/SLR/SA du 22 juin 2022, complété ensuite par la Loi n° 2022-30 du 20 décembre 2022 fixant le régime juridique du bail à usage d'habitation."*

### 2. Retranscription dans le Contrat PDF Officiel (`generateLeasePDF`)
- **Bandeau Supérieur du Contrat :**  
  `BÉNIN • LOI N° 2022-30 DU 20 DÉCEMBRE 2022 • ARRÊTÉ DU 22 JUIN 2022 • CONFORME OHADA`
- **Page 1 (Conditions Particulières & Fiche d'Engagement) :**  
  Présentation synthétique des parties (IFU, pièces, contact d'urgence ODJE Joseph), du logement (Allada), des conditions financières (loyer, caution loyer, caution électricité), du rappel solennel du fondement légal républicain, et des signatures électroniques scellées avec horodatage.
- **Page 2 et suivantes (Reproduction Intégrale des 9 Articles du Contrat Type) :**  
  Impression in extenso et sans abréviation de chacun des **9 articles réglementaires** (titre d'article officiel et corps juridique complet de l'article), visa du préambule de la Loi 2022-30 & Arrêté du 22 juin 2022, conditions particulières convenues éventuelles, cadre d'émargement et paraphes réciproques contradictoires des parties, pagination dynamique (`Page X sur Y`) et empreinte cryptographique SHA-256 sur toutes les pages.

### 3. Affichage dans le Parcours de Rédaction (`/leases/new` Étape 4)
- **Juridiction & Réglementation Nationale Applicable :**  
  `Bénin — Loi 2022-30 & Arrêté 2022 (Bénin)`
- **Texte Officiel Référencé :**  
  `Arrêté n° 0120/MCVDD/DC/SGM/DGHC/DCLR/SLR/SA du 22 juin 2022 & Loi n° 2022-30 du 20 décembre 2022`
- **Bandeau de Prescription d'Ordre Public :**  
  Affichage d'un encadré distinctif reprenant la formule officielle institutionnelle.

### 4. Application Immédiate à l'Ensemble des Baux Béninois et au Bail `BAIL-2026-762`
- Le contrat de bail nouvellement signé par **VOGLOSSOU JOHANE** et en attente de contresignature par **Olouwatoyin Richard ODJE** (`BAIL-2026-762`) ainsi que tous les baux sous juridiction béninoise enregistrés sur la plateforme (`BAIL-2026-421`, etc.) intègrent immédiatement et automatiquement `governingLaw: "Loi n° 2022-30 du 20 décembre 2022 & Arrêté du 22 juin 2022 (Bénin)"`.

---

## 35. Règle d'Or d'Exclusivité des Règlements Mobile Money & Suppression Stricte du Virement Bancaire dans les Contrats de Bail

> **RÈGLE D'ORDRE FINANCIER, D'INSTANTANÉITÉ DES FLUX ET DE SÉCURISATION DES PAIEMENTS EN AFRIQUE SUBSAHARIENNE**  
> **Dans les contrats de bail d'habitation et commerciaux émis par LOCAGESTION, les modalités de paiement des loyers et charges sont expressément restreintes et réservées aux canaux certifiés Mobile Money (Wave, MTN Mobile Money, Moov Money). La mention « Virement bancaire direct » est formellement proscrite et bannie de la section « CONDITIONS FINANCIÈRES STRICTES (FCFA) » du contrat officiel ainsi que des clauses réglementaires associées (Article 3), garantissant une réconciliation automatique et instantanée sans dépendre des délais et lourdeurs des virements bancaires traditionnels.**

### 1. Mentions Financières Contractuelles Strictes (Bloc 4 du Contrat PDF)
Dans le bloc rose *« CONDITIONS FINANCIÈRES STRICTES (FCFA) »* du contrat officiel PDF généré via `generateLeasePDF` ([pdf-download.ts](file:///Users/MAC/Desktop/LOCAGESTION/src/lib/export/pdf-download.ts)), la ligne des canaux acceptés est obligatoirement formulée comme suit :  
`• Canaux acceptés : Mobile Money (Wave, MTN, Moov)`  
*Toute inclusion de « Virement bancaire direct » ou de coordonnées RIB/IBAN bancaires est strictement interdite dans les stipulations contractuelles du bail.*

### 2. Harmonie avec les Articles Types du Contrat (Article 3)
Dans la reproduction intégrale des 9 articles types (Page 2 du contrat PDF et portail résidentiel), l'**ARTICLE 3 (Modalités de paiement du loyer et quittances électroniques)** stipule expressément :  
> *« Le loyer principal et les charges éventuelles sont payables mensuellement et par anticipation, au plus tard le 5 (cinq) de chaque mois civil échu. Les règlements s'effectuent prioritairement par transfert Mobile Money certifié (Wave, MTN Bénin, Moov Money) sur le compte ouvert au nom du Bailleur... »*

### 3. Application Immédiate au Bail `BAIL-2026-762` et à l'Ensemble des Baux
- Le contrat de bail nouvellement signé par **VOGLOSSOU JOHANE** et en attente de contresignature par **Olouwatoyin Richard ODJE** (`BAIL-2026-762`) ainsi que tous les baux enregistrés dans [data/leases.json](file:///Users/MAC/Desktop/LOCAGESTION/data/leases.json) et [lease-service.ts](file:///Users/MAC/Desktop/LOCAGESTION/src/lib/services/lease-service.ts) ont été expurgés de toute coordonnée ou mention de virement bancaire. Seuls les numéros certifiés Mobile Money (Wave, MTN, Moov) sont autorisés et scellés.

---

## 36. Règle d'Or de Scellement Immuable des États des Lieux lors de la Signature Bilatérale du Bail

> **RÈGLE FONDAMENTALE D'INTÉGRITÉ CONTRADICTOIRE, D'IMMUTABILITÉ PROBANTE ET DE SÉCURITÉ JURIDIQUE ABSOLUE DE L'ÉTAT DES LIEUX**  
> **Dès lors qu'un contrat de bail est signé par le bailleur et contresigné par le locataire (signature bilatérale effective ou statut actif), le procès-verbal d'état des lieux (EDL d'entrée ou de sortie), son dossier photographique, ses enregistrements vidéo contradictoires, ses relevés de compteurs (Cash Power, eau), son inventaire des clés et ses observations/réserves deviennent DÉFINITIVEMENT SCELLÉS et IMMUABLES. Il est strictement et techniquement impossible, tant pour le bailleur que pour le locataire, d'ajouter de nouvelles photos, d'ajouter des vidéos, de supprimer des médias existants, de modifier des légendes ou d'écrire/altérer des notes ou relevés. Les deux parties conservent un droit imprescriptible de consultation intégrale, de zoom photographique haute définition, de visionnage vidéo et de téléchargement du procès-verbal officiel scellé en PDF vectoriel avec sceau cryptographique SHA-256.**

### 1. Fondement Juridique & Intégrité Contradictoire (OHADA & Législations Nationales)
- L'état des lieux d'entrée et les constats contradictoires (photos horodatées, vidéos d'ensemble, index des compteurs) constituent la pièce maîtresse permettant de juger, lors du départ du locataire, de la réalité des dégradations locatives et de la restitution du dépôt de garantie (caution).
- Autoriser l'ajout unilatéral ou ultérieur de photos ou de réserves après contresignature du contrat ouvrirait la porte à des falsifications, contestations et litiges insolubles.
- Par conséquent, la signature bilatérale du bail opère un **scellement juridique automatique et irréversible** de l'état des lieux.

### 2. Verrouillage Technique au Niveau des Services (`InspectionService`)
- La méthode `InspectionService.isInspectionSealed(leaseId)` vérifie si le bail associé est bilatéralement signé (`(signedByLandlord && signedByTenant) || lease.status === 'actif' || lease.status === 'resilie'`).
- La méthode `InspectionService.saveInspection(leaseId, data)` refuse et bloque toute tentative d'écriture ou d'écrasement en base locale ou distante dès que `isInspectionSealed(leaseId)` est vrai, protégeant ainsi l'intégrité des données même en cas de tentative de forçage par script ou API.

### 3. Verrouillage Intégral de l'Interface Utilisateur (`InspectionModal`)
Lorsqu'un état des lieux est scellé (`isSealed = true`), la modale adopte un comportement strictement verrouillé et protecteur pour le bailleur comme pour le locataire :
- **Badge d'en-tête solennel :** Affichage d'un badge émeraude distinctif : `🔒 Scellé & Immuable • Bail Signé & Contresigné`.
- **Dossier Photos (Onglet Photos) :**
  - Bandeau officiel : *« Dossier Photographique Certifié Conforme & Scellé • Scellé Numérique Immuable »*.
  - Masquage intégral des boutons d'importation de photos, zones de téléversement (drag & drop), sélecteurs de fichiers locaux et boutons d'exemples de pièces.
  - Masquage des icônes de corbeille / suppression sur tous les clichés existants.
  - Verrouillage en texte brut lecture seule des intitulés, légendes et pièces (aucun champ modifiable).
  - Préservation intégrale du clic pour agrandissement en haute définition (Lightbox plein écran).
- **Dossier Vidéos (Onglet Vidéos) :**
  - Bandeau officiel : *« Dossier Vidéo Scellé & Immuable • Preuve Vidéo Scellée »*.
  - Masquage intégral des boutons d'enregistrement vidéo, téléversement de fichiers MP4/MOV et ajout de liens vidéo externes (Drive, Loom).
  - Masquage des boutons de suppression sur les vidéos enregistrées.
  - Verrouillage en texte brut des titres et pièces rattachées.
  - Préservation du lecteur vidéo intégré et des liens de visionnage contradictoire.
- **Relevé des Compteurs & Clés (Onglet Compteurs) :**
  - Bandeau d'information : *« Index de compteurs et inventaire des clés scellés suite à la signature bilatérale du bail »*.
  - Champs `meterCashPower`, `meterWater` et `keysDelivered` en `readOnly` absolu (fond grisé, curseur par défaut).
  - Boutons de sélection d'état général (`Neuf`, `Très bon`, `Bon`, `À rafraîchir`) désactivés (`disabled`).
- **Réserves & Observations (Onglet Observations) :**
  - Bandeau d'information scellé.
  - Zone de texte `notes` en `readOnly` absolu, interdisant toute modification ou ajout de mentions postérieures.
- **Pied de page de la modale (Footer Actions) :**
  - Disparition complète du bouton vert *"Enregistrer & Annexer au Bail"*.
  - Présence exclusive des boutons d'accès et d'audit : *"Télécharger PV Scellé (PDF)"* et *"Fermer la consultation"*.

### 4. Harmonisation dans l'Espace Bailleur (`/leases`) et le Portail Résident (`/portal`)
- Dans la console Bailleur (`/leases`), le bouton d'état des lieux affiche un cadenas et le badge de scellement dès signature bilatérale. L'ouverture de la modale s'effectue en mode scellé immuable (`readOnly={true}`).
- Dans le portail Locataire (`/portal`), les états des lieux sont présentés avec le badge `🔒 État des Lieux Scellé & Immuable` et ouvrent la modale en lecture scellée.
- Le document PDF vectoriel généré (`generateInspectionPDF`) certifie l'état contradictoire arrêté au jour de la remise des clés et de la signature bilatérale du bail.

---

## 37. Règle d'Or de Signalétique Universelle des Notifications & Badges Dynamiques sur la Cloche et le Menu Principal (Web, Mobile & App)

> **RÈGLE FONDAMENTALE DE VISIBILITÉ IMMÉDIATE & ZÉRO PERTE D'INFORMATION SUR TOUS LES SUPPORTS (WEB DESKTOP, MOBILE & APPLICATION PWA/TWA)**  
> **Dès lors qu'une notification, un événement ou un message arrive ou reste non traité dans n'importe quel espace de la plateforme (Bailleur, Locataire / Résident, Démarcheur ou Administrateur), le système active simultanément deux indicateurs visuels obligatoires :**  
> 1. **Sur la Cloche de notification (Header) :** Affichage instantané d'un badge rouge vif éclatant (`bg-rose-500 text-white font-black animate-pulse shadow-md`) contenant le nombre exact d'éléments non lus (ex: `(1)`, `1`, `2`, `9+`). Sur mobile et tablette, ce badge est également répercuté à l'identique sur le bouton du menu hamburger (`Menu`).  
> 2. **Sur le Bouton concerné dans le Menu Principal (Sidebar Desktop, Tiroir Mobile & App, Menu Résident) :** Affichage d'un badge numérique dynamique rouge vif pulsant (`bg-rose-500 animate-pulse`) positionné directement à côté du nom de la rubrique correspondant précisément à la nature de la notification.

### 1. Matrice Universelle de Routage des Badges par Rubrique
Chaque type d'événement, notification ou message reçu alimente de façon déterministe le bouton de menu dédié :
- **Baux & Contrats (`/leases` ou `/portal?tab=bail`) :**
  - Notifications de type `lease_signed`, `lease_transmitted`, `lease_available`, `lease_terminated`, `lease_reactivated`.
  - Contrats en attente de signature, nouveaux contrats contresignés par le locataire, baux réactivés ou résiliés.
- **Pannes & Interventions (`/incidents`) :**
  - Notifications de type `incident_reported`, `incident_update`, pannes transmises par le preneur ou devis/artisans assignés.
  - Incidents ouverts non clôturés nécessitant une intervention.
- **Paiements & Reçus / Mes Quittances (`/payments` ou `/portal?tab=quittances`) :**
  - Notifications de type `payment_declared`, `receipt_issued`, `payout_disbursed`, `advance_payment_declared`.
  - Paiements déclarés non vérifiés (Bailleur) ou quittances mensuelles et loyers en attente d'encaissement (Locataire).
- **Relances & Préavis (`/reminders` ou `/portal?tab=preavis`) :**
  - Notifications de type `notice_received`, `notice_issued`, `reminder_courtesy`, `formal_notice`, `departure_notice`.
  - Préavis de départ notifiés par le preneur ou relances formelles de loyer émises par le bailleur.
- **Messages (`/messages`) :**
  - Nouveaux messages instantanés reçus dans les conversations actives (`ConversationService.getAllConversations()`, décompte des messages non lus par espace).
- **Annonces & Visites (`/listings`) :**
  - Demandes de visite programmées (`visit_requested`), annonces approuvées ou refusées par la modération, notifications de boost.
- **Console Sécurité / Modération (`/admin`) :**
  - Alertes de sécurité, détection d'anomalies financières, tentatives de contournement de formules et signalements en attente d'audit pour les administrateurs.

### 2. Parité Rigoureuse Web Desktop, Mobile & Application Native PWA/TWA
- **Aucune rupture d'ergonomie :** La signalétique est rigoureusement identique que l'utilisateur soit sur grand écran d'ordinateur (PC/Mac), sur navigateur mobile (Safari iOS, Chrome Android) ou sur l'application installée via PWA ou TWA (Google Play Store).
- **Suppression des masquages arbitraires :** Les rubriques essentielles de l'Espace Résident (`Mes Quittances & Reçus`, `Mon Bail & Contrat`, `Passeport Solvabilité`) restent accessibles dans le menu principal sur desktop comme sur mobile, garantissant que les badges d'alerte soient toujours visibles quel que soit l'écran.

### 3. Diffusion Temps Réel & Signal Sonore Sans Rechargement de Page
- Dès l'enregistrement ou la mise à jour d'une notification ou d'un message, le système émet un événement local et une synchronisation multi-onglets via `BroadcastChannel('locagestion_realtime')`.
- Tous les onglets ouverts et instances mobiles actualisent instantanément le compteur de la cloche et les badges du menu principal sans nécessiter de rafraîchissement manuel de la page (`F5`).
- Un signal sonore doux et professionnel (`SoundService.playNotificationSound()`) retentit uniquement lors de l'incrémentation du nombre d'éléments non lus, excluant toute répétition intempestive en boucle.

### 4. Effacement Dynamique & Clôture Définitive
- **Sur les rubriques du Menu Principal (Sidebar) :** La consultation de la page dédiée (ex: se trouver sur `/leases`, `/payments`, `/incidents`) réinitialise le badge de cette section particulière dans le menu.
- **Sur la Cloche de Notification (Header) :** Le badge de la Cloche et le compteur global `unreadCount` sont décrémentés **exclusivement** lorsque l'utilisateur effectue une action volontaire :
  1. Clic sur la notification concernée dans le menu déroulant de la Cloche,
  2. Clic sur « Tout marquer lu »,
  3. Clic sur la croix de suppression de la notification.
- **Interdiction Formelle d'Effacement Silencieux :** Il est strictement interdit d'effacer ou de marquer comme lues les notifications de la Cloche au simple changement d'onglet ou lors du rafraîchissement d'une page métier, afin de garantir que l'utilisateur aperçoive toujours son badge `(1)` dès l'arrivée d'un événement.
- Dès que le compteur d'éléments non lus atteint zéro, le badge disparaît fluidement pour laisser place à une interface claire et épurée.

---

## 38. Règle d'Or du Modèle Architectural Universel & Structure Standardisée des Contrats de Bail (Inspiré de BAIL-2026-762)

> **RÈGLE FONDAMENTALE D'ARCHITECTURE, DE STRUCTURE ET D'AFFICHAGE STANDARDISÉ DES CONTRATS DE BAIL**  
> **Le contrat de bail officiel `BAIL-2026-762` (conclu entre le Bailleur VOGLOSSOU Johane et le Preneur Olouwatoyin Richard ODJE) constitue la matrice architecturale et la référence graphique suprême de LOCAGESTION. Aucun futur contrat de bail ne peut être généré, affiché, prévisualisé ou téléchargé sans respecter rigoureusement l'intégralité de cette structure ordonnée en deux volets indissociables : la Page 1 (Recto synthétique officiel et stipulations particulières scellées) et les Pages 2+ (Reproduction intégrale in extenso des 9 articles types d'ordre public avec émargement, paraphes et sceau juridique).**  
> **Si les données contractuelles (noms, identifiants, montants, adresses, contacts d'urgence) et les lois applicables varient dynamiquement selon le pays de situation du bien (Bénin, Côte d'Ivoire, Sénégal, Togo, Cameroun, etc.), l'ossature, l'ordonnancement des blocs, les mentions de certification et le niveau de détail restent 100 % intangibles et obligatoires.**

---

### 1. Architecture Complète de la Page 1 (Recto Contractuel Officiel & Stipulations Scellées)
La première page du contrat de bail A4 vectoriel doit obligatoirement comporter les **7 blocs ordonnés** suivants, sans aucune omission ni inversion :

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1. EN-TÊTE INSTITUTIONNEL : PAYS • RÉFÉRENCE LÉGALE D'ORDRE PUBLIC • OHADA   │
│    TITRE CENTRAL : CONTRAT OFFICIEL DE BAIL D'HABITATION CONFORME            │
├──────────────────────────────────────────────────────────────────────────────┤
│ 2. BANDEAU RÉFÉRENCE DU BAIL, DATE DE PRISE D'EFFET, STATUT ET DURÉE         │
├──────────────────────────────────────┬───────────────────────────────────────┤
│ 3. LE BAILLEUR (PROPRIÉTAIRE)        │ 3. LE PRENEUR (LOCATAIRE)             │
│    • Nom & Prénom officiel           │    • Nom & Prénom officiel            │
│    • Téléphone & Email               │    • Téléphone & Email                │
│    • IFU certifié DGI/ANDF           │    • Pièce d'identité CNI/CIP         │
│    • Adresse physique réelle         │    • IFU preneur ou Adresse           │
│    • Qualité Bailleur SHA-256        │    • Contact d'urgence complet        │
│    • Juridiction territoriale        │    • Destination des lieux loués      │
├──────────────────────────────────────┴───────────────────────────────────────┤
│ 4. OBJET DU BAIL & LOGEMENT LOUÉ                                             │
│    • Bien / Résidence • Lot d'habitation • Localisation réelle et fidèle     │
│    • Référence annonce liée (le cas échéant) • Équipements inclus            │
├──────────────────────────────────────────────────────────────────────────────┤
│ 5. CONDITIONS FINANCIÈRES STRICTES (FCFA / DEVISE LOCALE)                    │
│    • Loyer mensuel principal • Dépôt de garantie (Caution loyer plafonné)    │
│    • Caution Électricité / Compteurs (séparée) • Exigibilité stricte le 05   │
│    • Canaux exclusifs Mobile Money (Wave, MTN, Moov) — Zéro virement         │
├──────────────────────────────────────────────────────────────────────────────┤
│ 6. CADRE JURIDIQUE & CLAUSES RÉGLEMENTAIRES D'ORDRE PUBLIC PAR PAYS          │
│    • Préambule légal national • 5 clauses clés ordonnées numérotées          │
│    • Mention d'intégration contractuelle des articles des pages suivantes    │
├──────────────────────────────────────┬───────────────────────────────────────┤
│ 7. ATTESTATION CONTRESIGNATURE       │ 7. ATTESTATION CONTRESIGNATURE        │
│    ÉLECTRONIQUE DU BAILLEUR          │    ÉLECTRONIQUE DU PRENEUR            │
│    • Nom, Horodatage & SHA-256       │    • Nom, Horodatage & SHA-256        │
└──────────────────────────────────────┴───────────────────────────────────────┘
```

#### Détail des Exigences par Bloc de la Page 1 :
1. **En-tête Institutionnel :**
   - Fond sombre (`slate-900`) sur toute la largeur utile (178 mm sur A4).
   - Ligne 1 : Nom du pays en majuscules • Référence légale d'ordre public en vigueur • `CONFORME OHADA` (ex. : `BÉNIN • LOI N° 2022-30 DU 20 DÉCEMBRE 2022 • ARRÊTÉ DU 22 JUIN 2022 • CONFORME OHADA`).
   - Ligne 2 : Titre solennel en gras blanc : `CONTRAT OFFICIEL DE BAIL D'HABITATION CONFORME`.
2. **Bandeau Références, Statut & Horodatage :**
   - Cadre épuré fond `slate-50`, bordure `slate-200`.
   - Colonne gauche : `RÉFÉRENCE DU BAIL : BAIL-2026-XXX` et `PRISE D'EFFET : JJ/MM/AAAA`.
   - Colonne droite : `STATUT : CONTRAT SCELLÉ & ACTIF` (ou `EN ATTENTE DE SIGNATURE`) et `DURÉE : XX MOIS RENOUVELABLE`.
3. **Cadre Bilatéral des Parties Contractantes (Double Boîte Égale) :**
   - **Boîte Bailleur :** Titre gris `1. LE BAILLEUR (PROPRIÉTAIRE)`. Intègre impérativement le Nom complet, le téléphone direct, l'email, le Numéro IFU certifié (`Numéro IFU : XXXXXXXXXXXXX (DGI / ANDF certifié)`), l'adresse physique vérifiée, la qualité juridique (`Bailleur Propriétaire certifié SHA-256`) et la juridiction.
   - **Boîte Preneur :** Titre gris `2. LE PRENEUR (LOCATAIRE)`. Intègre impérativement le Nom complet, le téléphone direct, l'email, la nature et le numéro de pièce (`Pièce : CIP / CNI N° XXXXXXXXX`), l'adresse ou IFU preneur, la **personne à contacter en cas d'urgence avec son nom, son numéro de téléphone et son lien de parenté** (`Urgence : Nom Prénom (Tél: +229 XX XX XX XX • Relation)`), et la destination d'habitation exclusive.
4. **Objet du Bail & Logement Loué :**
   - Désignation claire du bien et du lot loué.
   - **Localisation géographique réelle et fidèle :** Mention obligatoire du quartier, de la ville et du pays réel (ex. `Allada, Quartier Donou/Wakpleta, Bénin`). Prohibition absolue d'injecter une ville fictive.
   - **Référence d'annonce :** Si le bail est issu d'une publication, mention de la référence unique (ex. `A-BJ-17635`) et du retrait automatique de la diffusion en ligne.
   - Équipements inclus (compteurs individuels, sanitaires, eau).
5. **Conditions Financières Strictes (Cadre Rose Mis en Avant) :**
   - Fond teinté rose pâle (`rose-50`), bordure rose (`rose-200`), titre rouge bordeaux `CONDITIONS FINANCIÈRES STRICTES (FCFA)`.
   - Loyer mensuel principal en gras.
   - Dépôt de garantie (Caution) plafonné selon la loi du pays (ex. max 3 mois au Bénin, 2 mois en Côte d'Ivoire).
   - **Caution Électricité / Compteurs individualisée :** Distincte de la caution de loyer (ex. `25 000 FCFA`).
   - Exigibilité obligatoire : `Payable au plus tard le 05 de chaque mois civil`.
   - Canaux de paiement exclusifs : `Mobile Money (Wave, MTN, Moov)` — Suppression stricte de tout virement bancaire.
6. **Cadre Juridique & Clauses Réglementaires d'Ordre Public du Pays :**
   - Intitulé mentionnant la loi nationale applicable.
   - Préambule légal du pays (ex. pour le Bénin : Arrêté du 22 juin 2022 et Loi n° 2022-30 du 20 décembre 2022).
   - Les 5 clauses majeures résumées : Destination exclusive, cautionnement conforme & restitution sous 30 jours, réparations et charges, clause résolutoire automatique après 30 jours d'impayé, enregistrement fiscal et tribunal territorialement compétent.
   - Clause d'intégration solennelle : `* INTÉGRALITÉ CONTRACTUELLE : L'ensemble des articles et clauses types d'ordre public reproduits in extenso en page(s) suivante(s) font corps avec le présent contrat.`
7. **Attestation de Contresignature Électronique Horodatée :**
   - Signature du Bailleur avec date et mention `Signé numériquement [CONFORME]`.
   - Signature du Preneur avec date et mention `Contresigné numériquement [CONFORME]`.

---

### 2. Architecture Complète des Pages Suivantes (Reproduction In Extenso des Articles du Contrat)
Les pages 2 et suivantes reproduisent sans troncature l'intégralité du corps contractuel d'ordre public :

1. **En-tête de Continuité Institutionnelle sur Chaque Page :**
   - Bandeau sombre rappelant le pays, la référence du bail, le nombre d'articles intégrés et le visa de la loi nationale.
2. **Bandeau Préambule Juridique Officiel :**
   - Cadre ambré (`amber-100` / `amber-500`) rappelant le fondement juridique républicain et les textes législatifs régissant le contrat.
3. **Reproduction In Extenso des 9 Articles Types Réglementaires :**
   Chaque article est encadré individuellement avec puce latérale sombre, titre en majuscules et texte intégral :
   - **Article 1 :** Objet et Consistance des Locaux.
   - **Article 2 :** Prise d'Effet, Durée et Tacite Reconduction.
   - **Article 3 :** Loyer Mensuel, Charges et Modalités de Paiement (rappel de l'échéance du 5 et des canaux Mobile Money).
   - **Article 4 :** Dépôt de Garantie (Caution de loyer et caution compteurs/énergie) et Restitution sous 30 jours max.
   - **Article 5 :** Obligations Spécifiques et Entretien Courant du Preneur.
   - **Article 6 :** Obligations, Garanties et Jouissance Paisible du Bailleur.
   - **Article 7 :** Travaux, Grosses Réparations (Bailleur) et Menues Réparations Locatives (Preneur).
   - **Article 8 :** Clause Résolutoire Expresse et Résiliation de Plein Droit (expulsion 30 jours après mise en demeure infructueuse).
   - **Article 9 :** Régime Fiscal, Enregistrement (DGI/ANDF) et Attribution de Compétence Juridictionnelle.
4. **Article Complémentaire (Conditions Particulières) :**
   - Si des conditions spécifiques ont été convenues entre les parties, elles sont insérées dans un cadre dédié teinté rose.
5. **Bloc Paraphes et Approbation Réciproque :**
   - Cadre gris regroupant l'émargement formel :
     - `Paraphe Bailleur : « Lu et approuvé » • Signé électroniquement par <Nom Bailleur>`
     - `Paraphe Preneur : « Lu et approuvé » • Contresigné électroniquement par <Nom Preneur>`
   - **Badge Sceau officiel centré à l'intérieur du cadre sans aucun débordement :**
     `SCEAU DE CONFORMITÉ JURIDIQUE OHADA & UEMOA — DOCUMENT OPPOSABLE DE PLEIN DROIT`
6. **Pied de Page Universel Horodaté sur Toutes les Pages :**
   - `LOCAGESTION • <Référence courte de la loi> • Page X sur Y • Piste d'audit SHA-256 : <Hash>... • Opposable de plein droit`.

---

### 3. Matrice de Variabilité Déterministe Multi-Pays (UEMOA / CEMAC) & Multi-Acteurs
La rigueur structurelle est universelle, tandis que le contenu s'adapte de manière déterministe grâce au moteur `country-tenancy-law.ts` :

| Élément Variable | Bénin (BJ) — Exemple BAIL-2026-762 | Côte d’Ivoire (CI) | Sénégal (SN) | Togo (TG) | Cameroun (CM) / CEMAC |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Loi d'Ordre Public** | Loi n° 2022-30 & Arrêté du 22 juin 2022 | Loi n° 2019-576 du 26 juin 2019 | Loi n° 81-52 & Décrets loyers | Décret n° 2022-034/PR | Législation CEMAC & Loi 2004/003 |
| **Plafond Caution Loyer** | 3 mois de loyer max | 2 mois de caution max | 2 mois de caution max | 3 mois de caution max | 2 à 3 mois usuel |
| **Plafond Avance Loyer** | 3 mois d'avance max | 2 mois d'avance max | 2 mois d'avance max | 3 mois d'avance max | 3 mois usuel |
| **Caution Compteurs** | Séparée (ex. 25 000 FCFA) | Séparée (Compteurs CIE/SODECI) | Séparée (Woyofal / Senelec) | Séparée (Compteurs Cash Power) | Séparée (Compteurs Eneo / CDE) |
| **Délai Restitution** | 30 jours calendaires max | 30 jours calendaires max | 30 jours calendaires max | 30 jours calendaires max | 30 jours max |
| **Canaux Acceptés** | Mobile Money (Wave, MTN, Moov) | Mobile Money (Wave, Orange, MTN, Moov) | Mobile Money (Wave, Orange Money) | Mobile Money (T-Money, Flooz) | Mobile Money (MTN MoMo, Orange) |
| **Autorité Fiscale** | DGI Bénin & ANDF (IFU obligatoire) | DGI Côte d'Ivoire (Numéro CC) | DGID Sénégal (NINEA) | OTR Togo (Numéro NIF) | DGI Cameroun (Numéro NIU) |
| **Juridiction Compétente** | Tribunal de Première Instance de Cotonou | Tribunal de Commerce / TPI Abidjan | Tribunal d'Instance de Dakar | Tribunal de Première Instance de Lomé | TPI de Douala / Yaoundé |

---

### 4. Règles d'Or d'Intégrité Graphique & Technique (Zéro Régression)
1. **Élimination Absolue des Caractères Parasites :** Interdiction d'utiliser le caractère `✓` dans les chaînes de texte jsPDF en police helvetica (qui se traduisait par l'apostrophe parasite `'`). Utiliser exclusivement des mentions textuelles certifiées comme `(DGI / ANDF certifié)` ou `[CONFORME]`.
2. **Cadrage et Centrage du Sceau Juridique :** Le sceau officiel de conformité OHADA & UEMOA doit être rigoureusement centré avec `{ align: 'center' }` à l'intérieur d'un rectangle aux dimensions calculées, éliminant tout risque de texte tronqué sur la marge droite.
3. **Contact d'Urgence Obligatoire :** Tout contrat de bail doit obligatoirement résoudre et faire figurer le contact d'urgence du locataire sous la forme `Urgence : Nom Prénom (Tél: Téléphone • Relation)`.
4. **Localisation Géographique Fidèle :** La désignation du bien et sa localisation doivent refléter l'adresse réelle du bien loué (ex. `Allada, Quartier Donou/Wakpleta, Bénin`). Aucune adresse fictive ou arbitraire ne doit être insérée.
5. **Inviolabilité Post-Signature :** Dès contresignature par le locataire, le contrat et ses états des lieux associés sont scellés et infalsifiables.

---

## 39. Règle d'Or d'Unicité Absolue des Fiches Locataires, Déduplication Stricte & Gestion Multi-Baux dans le Répertoire Bailleurs

> **Principe d'inviolabilité & d'intégrité du Répertoire des Locataires (`/tenants`) :**  
> Une personne physique ou morale preneuse de bail ne peut, sous aucun prétexte ni aucune circonstance technique, apparaître en double dans le répertoire d'un bailleur. Même si un même locataire souscrit plusieurs baux distincts avec le bailleur (ex. : habitation principale + local commercial, ou plusieurs lots résidentiels), sa fiche locataire demeure **strictement unique** dans la liste, et le compteur affiché en tête de page et de liste indique le nombre exact de locataires uniques sous contrat sous la forme standardisée `(X)`.

### 1. Périmètre d'Affichage Strict : Locataires Sous Contrat Réel
1. **Éligibilité Exclusive :** La liste `/tenants` affiche exclusivement et strictement les preneurs / locataires avec lesquels le bailleur connecté a effectivement conclu ou signé un contrat de bail (`isLeaseMatchingLandlord(lease, user)`).
2. **Exclusion des Brouillons et Tiers Inconnus :** Aucun locataire fictif, bail démo résiduel ou profil sans relation contractuelle validée avec le bailleur ne peut être injecté dans la liste.

### 2. Règle d'Unicité Absolue & Déduplication Déterministe
1. **Une Seule Carte par Locataire :** Un preneur ne doit JAMAIS s'afficher 2 fois dans la liste, peu importe la multiplicité des contrats souscrits.
2. **Résolution Canonique Multi-Facteurs de l'Identité Preneur :**
   Le regroupement des baux s'opère par clé canonique prioritaire :
   - Identité canonique certifiée (ex. `isCanonicalJojoVog` -> `canonical_jojo_vog`).
   - Identifiant unique de compte utilisateur (`matchedUser.id` ou `lease.tenantId`).
   - Adresse email normalisée (`areEmailsEqual`).
   - Numéro de téléphone / WhatsApp normalisé (8 derniers chiffres significatifs via `arePhoneNumbersEqual`).
   - Numéro de Matricule officiel certifié (ex. `LOCA-MAT-BJ-17635`).
   - Nom complet canonique normalisé.

### 3. Gestion Ergonomique & Financière du Multi-Baux
Lorsqu'un locataire a souscrit plusieurs baux avec le bailleur (`leasesCount > 1`) :
1. **Badge Distinctif sur la Carte :** Affichage d'un badge ambre dédié `<span className="bg-amber-50 text-amber-700">X baux souscrits</span>`.
2. **Cumul Financier Transparent :** La carte de gauche et le panneau détail affichent le loyer mensuel cumulé de l'ensemble de ses contrats : `Loyer cumulé : X FCFA/mois (N baux)`.
3. **Sélecteur de Baux Instantané (Panneau Détail) :**
   - Un sélecteur de contrat sous forme de pilules cliquables (`[BAIL-2026-421] [BAIL-2026-422]`) est mis à la disposition du bailleur en tête de fiche.
   - Le clic sur un bail adapte instantanément toutes les vues contextuelles : désignation du bien loué, adresse et repère local, loyer unitaire et caution, quittances associées, états des lieux d'entrée/sortie, et génération PDF conforme du contrat spécifique sélectionné.
   - Les boutons d'action (Résilier le bail, Réactiver le bail sous 30 jours, Télécharger le PDF officiel) s'appliquent précisément au bail sélectionné sans impacter les autres contrats du même locataire.

### 4. Signalétique Normalisée du Compteur en Tête de Page et de Liste `(X)`
1. **Format Obligatoire entre Parenthèses :** Le nombre de locataires sous contrat doit impérativement être affiché entre parenthèses, selon la norme demandée (ex: `(2)` ou `(3)`).
2. **Double Affichage Systématique :**
   - **En-tête de la page principale :** À côté du titre `Répertoire des Locataires & Dossiers`, le badge numérique arbore la valeur exacte `({filteredTenants.length})` (ex. `(2)`).
   - **En-tête de la colonne de gauche :** Immédiatement au-dessus du champ de recherche et des filtres, une barre dédiée arbore la mention `Locataires sous contrat ({filteredTenants.length})`.
3. **Zéro Fausse Volumétrie :** Le compteur reflète rigoureusement le nombre de personnes physiques/morales uniques filtrées, éliminant tout comptage artificiel basé sur le nombre brut de contrats.

---

## 40. Règle d'Or du Capital Confiance Initial (100/100), Échéance Loyer J+1 le 5 & Barème des Paliers de Solvabilité

> **Principe de Présomption d'Excellence & Intégrité Calendrière :**  
> Tout preneur / locataire créant un compte sur la plateforme LOCAGESTION hérite **obligatoirement et sans exception d'un score initial de 100/100** au titre de son **Capital Confiance Initial Certifié (Palier Vert • Solvabilité Maximale)**.  
> Par la suite, son score évolue de façon déterministe et transparente en stricte conformité avec le **Barème Officiel des Paliers de Solvabilité**, sous le respect de la règle d'échéance légale et contractuelle : **« Le LOYER du mois J est payable au plus tard la date 5 du mois J+1 »**.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        BARÈME OFFICIEL DES PALIERS DE SOLVABILITÉ                     │
├───────────────────┬───────────────────┬────────────────────────┬───────────────────────┤
│  🟢 VERT (85-100) │  🔵 BLEU (70-84)  │   🟠 ORANGE (50-69)    │    🔴 ROUGE (0-49)    │
│Solvabilité Maximal│  Locataire Fiable │   Vigilance Requise    │ Risque Élevé d'Impayé │
├───────────────────┼───────────────────┼────────────────────────┼───────────────────────┤
│Nouveau compte ou  │Retards très légers│Retards répétés         │Retard > 15 jours      │
│règlements à l'heure(< 5 j.) résolus   │(6 à 15 j.) ou relance  │après le 5 de J+1,     │
│Dossier prioritaire│rapidement. Profil │active. Garant ou       │mise en demeure active │
│sans caution suppl.│validé à 95%.      │justificatifs demandés. │ou impayé persistant.  │
│Pénalité : 0 pt    │Pénalité : -16 pts │Pénalité : -35 pts      │Pénalité : -55 pts     │
└───────────────────┴───────────────────┴────────────────────────┴───────────────────────┘
```

### 1. Capital Confiance Initial de 100/100 à la Création de Compte
1. **Attribution Systématique & Inconditionnelle :** Tout nouveau compte locataire (qu'il soit invité par un bailleur ou inscrit spontanément) reçoit dès son initialisation :
   - Un score de départ de **100/100**.
   - Le statut officiel **Palier Vert (85 à 100) — Solvabilité Maximale**.
   - Le facteur d'entrée certifié :  
     `Score d’entrée officiel : Capital confiance initial de 100 points certifié par LOCAGESTION (Initial)`.
2. **Prohibition Stricte des Pénalités Prématurées :** Aucun algorithme ne peut minorer le score d'un locataire avant qu'un manquement formel et effectif sur une échéance échue n'ait été constaté.

### 2. Règle Fondamentale d'Échéance du Loyer : « Loyer du mois J payable au plus tard le 5 de J+1 »
1. **Terme de Jouissance & Période Couverte :** Le loyer d'un mois $J$ (ex. Novembre 2026) couvre la jouissance des lieux durant le mois $J$.
2. **Échéance Maximale de Règlement :** Par la loi et les dispositions contractuelles UEMOA/CEMAC, ce loyer du mois $J$ est payable **au plus tard le 5 du mois suivant $J+1$ à 23h59:59** (ex. le 5 Décembre 2026 pour le loyer de Novembre 2026).
3. **Absence de Retard en Cours de Mois $J$ :** Pendant tout le mois calendaire $J$ (du 1er au dernier jour du mois), le loyer du mois $J$ n'est **JAMAIS en retard**. Il ne peut faire l'objet d'aucune pénalité ni dégradation de score.
4. **Calcul Exclusif sur les Mois Révolus Antérieurs :**
   - Seuls les mois passés $M$ ($M \le J-1$) dont la date limite d'exigibilité (le 5 du mois $M+1$) est formellement dépassée peuvent faire l'objet d'un décompte de jours de retard.
   - **Condition d'Occupation Contractuelle :** Un mois $M$ ne peut être vérifié que si le locataire avait un bail actif au cours de ce mois $M$ (date de début de bail $\le$ mois $M$).
   - **Exemple concret :** Pour un bail signé le 28 Novembre 2026 (ex. `BAIL-2026-762` d'Olouwatoyin Richard ODJE), le locataire n'avait aucun bail en Octobre 2026. Son premier mois de location est Novembre 2026, payable au plus tard le 5 Décembre 2026. Au 29 Novembre 2026, son retard est rigoureusement de 0 jour et son score est de **100/100**.

### 3. Application Déterministe du Barème Officiel des Paliers
En cas de retard constaté après le 5 du mois $J+1$ :
1. **Vert (85 à 100) — Solvabilité Maximale :**
   - Retards : 0 jour après le 5 de $J+1$.
   - Bonus de Régularité : **+2 points** par quittance réglée et validée (plafonné à 100 points au total) avec mention :  
     `X quittance(s) réglée(s) et validée(s) : Paiements validés consolidant votre antériorité locative positive (+X pts)`.
2. **Bleu (70 à 84) — Locataire Fiable :**
   - Retards très légers : **1 à 5 jours** après le 5 du mois $J+1$ (du 6 au 10 du mois $J+1$).
   - Pénalité : **-16 points** (score ramené à 84/100 en l'absence de bonus).
3. **Orange (50 à 69) — Vigilance Requise :**
   - Retards répétés : **6 à 15 jours** après le 5 du mois $J+1$ (du 11 au 20 du mois $J+1$).
   - Pénalité : **-35 points** (score ramené à 65/100).
4. **Rouge (0 à 49) — Risque Élevé d'Impayé :**
   - Retard critique : **plus de 15 jours** après le 5 du mois $J+1$ (après le 20 du mois $J+1$).
   - Ou existence d'une **Mise en demeure formelle** enregistrée pour impayés (`Notice` active).
   - Pénalité : **-55 points** (score abaissé en zone critique $\le 45/100$).

### 4. Restitution & Mise à Jour Universelle des Comptes Locataires
1. **Recalcul Automatique Instantané :** L'ensemble des fiches locataires de la plateforme (`/tenants`, `/portal`, `/admin`) calculent leur score en temps réel via `TenantScoringService.calculateScore`.
2. **Restauration des Comptes Indûment Pénalisés :** Tous les comptes de locataires ayant été erronément affichés à 65/100 (tels qu'Olouwatoyin Richard ODJE ou Théodora DJIGLA) retrouvent instantanément leur note légitime de **100/100 avec badge Vert Vif**, sans résidu de fausse pénalité.

---

## 41. Règle d'Or des Notifications Push sur Écran de Verrouillage & Service Worker Mobile (Android, iOS & TWA)

> **RÈGLE CRITIQUE D'ALERTES MOBILES EN TEMPS RÉEL SUR ÉCRAN VERROUILLÉ**  
> **Toutes les notifications de la plateforme LOCAGESTION (Paiements & Quittances, Baux & Contresignatures, Pannes & Interventions urgentes, Messages & Discussions directes) doivent obligatoirement pouvoir réveiller le smartphone de l'utilisateur et s'afficher directement sur son écran de verrouillage (Lock Screen), même lorsque le téléphone est en veille, verrouillé ou que l'application est fermée.**

### 1. Architecture Technique Fondée sur le Service Worker Mobile (`/sw.js`)
1. **Service Worker d'Arrière-Plan Dédié (`public/sw.js`) :**
   - Un script d'écoute système actif en permanence sur le terminal de l'utilisateur (Android, iOS 16.4+, PWA, TWA Google Play Store et navigateurs modernes).
   - Enregistrement automatique et transparent au montage de l'application via `PushNotificationService.init()`.
2. **Propriétés Obligatoires pour Écran de Verrouillage :**
   Toute notification générée par le système doit impérativement comporter :
   - `requireInteraction: true` : maintien persistant sur l'écran verrouillé jusqu'à action ou balayage volontaire de l'utilisateur.
   - `renotify: true` : réveil immédiat de l'écran et déclenchement sonore/vibratoire même en cas d'alertes successives.
   - `vibrate: [250, 100, 250, 100, 250]` : motif de vibration mobile distinctif à triple impulsion.
   - `icon: '/icon-192.png'` et `badge: '/icon-192.png'` : identité visuelle officielle LOCAGESTION.
   - `data: { url: ... }` : redirection directe en 1 clic vers l'élément concerné (ex: `/portal?tab=bail`, `/leases`, `/incidents`, `/messages`).
   - `actions: [{ action: 'open', title: 'Ouvrir' }, { action: 'close', title: 'Fermer' }]` : boutons d'interaction rapide natifs sur l'écran verrouillé.

### 2. Événements Majeurs Déclenchant le Push sur Écran Verrouillé
Le déclenchement d'une alerte sur écran de verrouillage est universel et instantané sur :
1. **Encaissements & Loyers :** Confirmation de paiement reçu (pour le bailleur) et délivrance de quittance certifiée (pour le locataire).
2. **Contrats & Signatures :** Notification de bail prêt à signer, contresignature électronique bilatérale validée, ou réactivation de bail.
3. **Pannes & Maintenance d'Urgence :** Déclaration d'incident domestique grave (fuite, coupure électrique, serrurerie) ou intervention programmée d'un artisan.
4. **Messagerie Sécurisée :** Réception d'un message direct entre le bailleur et le preneur.
5. **Mises en Demeure & Relances :** Réception d'un avis d'échéance ou d'une mise en demeure formelle.

### 3. Gestion de l'Autorisation & Contrôles Utilisateurs
1. **Bandeau d'Activation Tactile (`LockScreenPushPrompt.tsx`) :**
   - Invitation discrète et élégante proposée à l'utilisateur sur mobile et desktop pour autoriser l'affichage sur écran verrouillé.
   - Possibilité d'activer en 1 seul tap (`Activer maintenant`) ou de différer (`Plus tard`).
2. **Contrôle Intégré dans le Menu Notifications (`Header.tsx`) :**
   - La cloche de notifications affiche en permanence l'état du push sur écran de verrouillage :
     - Badge vert pulsant : `✓ Actif (Push Mobile)` si accordé.
     - Bouton d'action directe : `🔔 Activer sur l'écran` si non activé.
3. **Compatibilité Totale Écosystème Mobile :**
   - **Android & TWA Play Store :** Allumage immédiat de l'écran, bannière lock screen et canal de notification prioritaire.
   - **Apple iOS (iPhone/iPad) :** Conforme aux standards Apple Web Push (iOS 16.4+) dès ajout de l'application sur l'écran d'accueil.

---

## 42. Règle d'Or de Visibilité Absolue et Accès Immédiat Mobile à la Contresignature des Baux (Web Mobile & Smartphone)

> **RÈGLE CRITIQUE DE RESTITUTION VISUELLE & ACTIONNABLE DES BAUX EN ATTENTE SUR WEB MOBILE**  
> **Dès lors qu'un bailleur transmet un contrat de bail officiel pour contresignature électronique (`status: 'en_attente_signature'`), ce contrat DOIT ÊTRE IMMÉDIATEMENT, DISTINCTEMENT ET UNIVERSELLEMENT VISIBLE AU TOUT PREMIER PLAN SUR LE SMARTPHONE DU LOCATAIRE EN WEB MOBILE, QUEL QUE SOIT L'ONGLET OUVERT (ACCUEIL, MON BAIL, QUITTANCES, EDL, SOLVABILITÉ), AVEC UN ACCÈS DIRECT EN 1 CLIC À LA SIGNATURE TACTILE OU PARAPHE.**

### 1. Analyse des Causes Racines & Défaillances Éliminées sur Web Mobile
1. **Absence de Bannière Haute Visibilité Dédiée Mobile :**
   Sur les écrans de smartphones (viewport étroit $\le 768\text{px}$), les bannières nichées au cœur des listes scrollables ou conditionnées à un sous-onglet spécifique (`bailSubTab === 'tout'`) n'étaient pas visibles immédiatement par le locataire à son ouverture de session.
2. **Cloisonnement par Onglet Éliminé :**
   Si le preneur arrivait sur `/portal` ou naviguait vers un autre onglet, il perdait la trace du contrat à signer. L'alerte contractuelle mobile est désormais **omniprésente et persistante sur l'ensemble des vues du portail résident** tant que la signature n'a pas été apposée.
3. **Robustesse de la Détection & Tolérance Nom / Matricule :**
   Le rapprochement du bail avec le locataire connecté (`isLeaseMatchingUser`) prend en compte de manière tolérante :
   - Le **Matricule Officiel** complet (`LOCA-MAT-BJ-94454`) ou sa séquence numérique (`94454`).
   - L'inversion prénom/nom et la casse par décomposition tokenisée des mots (`Wilfried KINTOMONHO` $\equiv$ `KINTOMONHO Wilfried`).
   - L'identifiant de bail transmis en paramètre d'URL (`queryLeaseId`).

### 2. Spécifications Ergonomiques & Graphiques de la Bannière Mobile
1. **Positionnement Périphérique Prioritaire (`lg:hidden`) :**
   - Positionnée immédiatement sous le header et **au-dessus des onglets segmentés**, en tête absolue de la vue mobile.
   - Style distinctif : Gradient Ambre vif (`from-amber-500 via-amber-600 to-amber-700`), bordure dorée `border-2 border-amber-300`, halo d'attention `ring-4 ring-amber-500/25` et icône stylet animée (`animate-bounce`).
2. **Transparence Contractuelle Immédiate :**
   - Badge officiel : `Signature Requise` et référence scellée (ex: `BAIL-2026-230`).
   - Désignation précise du bien et du lot loué (ex: `Chambre salon sanitaire avec staff + Hall`).
   - Synthèse financière : Loyer mensuel certifié et identité du bailleur ayant signé.
3. **Bouton d'Action Directe Tactile en 1 Clic :**
   - Bouton géant contrasté : **« ✍️ Examiner & Signer mon Contrat maintenant »**.
   - Déclenche instantanément la modal de contresignature électronique (`TenantSignLeaseModal`) sans navigation intermédiaire.

### 3. Signalétique Dynamique dans la Barre d'Onglets Mobile
1. **Badge d'Alerte Pulsant sur l'Onglet Contrat :**
   - L'onglet `Mon Bail & Contrat` arbore un badge rougeoyant / ambre pulsant **« À signer »** sur smartphone pour guider visuellement l'usager dès son entrée.
2. **Pérennité dans la Sous-Section Bail :**
   - À l'intérieur de l'onglet `Mon Bail & Contrat`, la carte du contrat à signer reste immuablement affichée en tête même si le locataire consulte d'autres sous-onglets (`edl`, `identite`, `bailleur`).

---

## 43. Règle d'Or d'Intégrité des Modes de Règlement (Exclusion Stricte de la Mention FedaPay pour les Encaissements Manuels) & Mention Obligatoire de l'Adresse du Bien Valant Justificatif de Domicile sur les Quittances

> **RÈGLE CRITIQUE D'INTÉGRITÉ JURIDIQUE DES ENCAISSEMENTS & VALEUR PROBANTE DE JUSTIFICATIF DE DOMICILE DES QUITTANCES**  
> **1. LA MENTION « (Passerelle FedaPay) » EST STRICTEMENT RÉSERVÉE AUX SEULES TRANSACTIONS EN LIGNE RÉELLEMENT EXÉCUTÉES VIA L'API/PASSERELLE FEDAPAY. Tout encaissement manuel enregistré par le bailleur (via le bouton « Encaisser un loyer »), virement direct, ou paiement en espèces ne doit JAMAIS comporter la mention FedaPay, mais uniquement le nom réel et pur de l'opérateur (ex: « MTN Mobile Money », « Moov Money », « Wave Mobile Money », « Virement Bancaire », « Règlement en Espèces »).**  
> **2. TOUTE QUITTANCE DE LOYER DOIT OBLIGATOIREMENT FAIRE FIGURER L'ADRESSE GÉOGRAPHIQUE COMPLÈTE DU BIEN LOUÉ AVEC LE QUARTIER EXPLICITEMENT MENTIONNÉ (ex: « Quartier Donou/Wakpleta, Allada, Bénin », « Quartier Dogoudo, Allada, Bénin », « Quartier Haie Vive, Cotonou, Bénin ») AFIN D'ÊTRE JURIDIQUEMENT VALIDE ET OPPOSABLE COMME JUSTIFICATIF OFFICIEL DE DOMICILE auprès des administrations publiques, préfectures, ambassades, banques et tribunaux (Bénin, zone UEMOA et CEMAC). L'omission du quartier ou l'affichage de la seule ville est strictement prohibé.**

### 1. Analyse des Défaillances Corrigées & Risques Juridiques Éliminés
1. **Confusion entre Passerelle FedaPay et Encaissements Directs :**
   - Auparavant, certains composants (`ReceiptModal`, `pdf-download.ts`, `/verify/[code]`) affichaient systématiquement `(Passerelle FedaPay)` dès que la méthode sélectionnée était MTN ou Moov.
   - Or, lorsqu'un bailleur enregistre manuellement un encaissement déjà perçu directement hors ligne ou sur son propre compte Momo (avec référence de transaction de l'opérateur GSM, ex: `13489387475`), FedaPay n'est pas intervenu comme intermédiaire de paiement.
   - Indiquer « Passerelle FedaPay » dans ce cas constituait une fausse mention trompeuse pour les services fiscaux, les auditeurs et les parties prenantes.
2. **Exigence Réglementaire du Justificatif de Domicile :**
   - En droit civil et administratif (UEMOA/CEMAC), une quittance de loyer ne peut valoir attestation ou justificatif de domicile que si l'adresse physique précise du logement y est explicitement inscrite. La seule mention du nom de la résidence (ex: « CHAMBRE SALON SANITAIRE ») sans ville ni quartier était insuffisante pour les démarches administratives du locataire (banque, visa, passeport, raccordement compteurs).

### 2. Règles Techniques d'Implémentation Universelle
1. **Formatage Dynamique et Étanche des Libellés de Règlement (`formatPaymentMethodLabel`) :**
   - La fonction `formatPaymentMethodLabel(method, transaction)` analyse les attributs de la transaction :
     - La mention `(Passerelle FedaPay)` est ajoutée **EXCLUSIVEMENT** si `transaction.gateway === 'fedapay'`, `id.startsWith('pay-feda-')`, ou `transaction.isFedaPay === true`.
     - Pour les règlements manuels et directs (créés via « Encaisser un loyer » ou « QuickActionModal »), les libellés sont épurés :
       - `MTN Mobile Money`
       - `Moov Money`
       - `Wave Mobile Money`
       - `Orange Money`
       - `Celtiis Cash`
       - `Virement Bancaire`
       - `Règlement en Espèces / Reçu direct`
2. **Résolution Automatique et Pérenne de l'Adresse du Bien (`resolvePaymentPropertyAddress`) :**
   - Chaque quittance résout l'adresse complète :
     1. Depuis les champs de la transaction : `propertyAddress` ou `propertyLocation`.
     2. À défaut, par rapprochement avec le bail actif (`LeaseService.getLeases()`) en extrayant le quartier, la commune/ville et le pays.
     3. À défaut, par rapprochement canonique déterministe avec les biens réels de la plateforme (ex: *Dogoudo, Allada, Bénin* ; *Haie Vive, Cotonou, Bénin* ; *Zogbadjè, Abomey-Calavi, Bénin*).
   - Zéro quittance ne peut être émise ou affichée sans adresse géographique complète.
3. **Mise à Jour Complète des Canaux d'Affichage & de Téléchargement :**
   - **Modal Quittance (`ReceiptModal.tsx`) :** Affichage de l'adresse du bien avec géolocalisation 📍, libellé exact de paiement sans mention FedaPay indue, et formule d'attestation déclarant la quittance comme justificatif officiel de domicile.
   - **Génération PDF Haute Fidélité (`pdf-download.ts`) :**
     - Hauteur augmentée pour intégrer l'adresse complète dans le bloc Preneur.
     - Mention explicite en vert bold : `✓ Vaut Justificatif Officiel de Domicile`.
     - Intitulé du bloc légal : `ATTESTATION LÉGALE D’ENCAISSEMENT & JUSTIFICATIF DE DOMICILE`.
   - **Guichet Public de Vérification (`/verify/[code]`) :** Affichage de l'adresse géographique certifiée et libellé de méthode rigoureusement aligné avec l'origine réelle de l'encaissement.
   - **Base de Données & Synchronisation Réseau (`data/payments.json`, `data/verified_payments.json`, `/api/sync`) :** Rétrocompatibilité et enrichissement systématique de toutes les quittances avec leurs adresses respectives et leurs flags de passerelle (`gateway: 'direct' | 'fedapay'`).

---

## 44. Règle d'Or d'Unicité Stricte des Quittances de Loyer, Déduplication Absolue & Élimination des Faux Numéros

> **RÈGLE CRITIQUE D'UNICITÉ DU LIVRE FINANCIER & VÉRACITÉ DES COORDONNÉES DES LOCATAIRES**  
> **1. UNICITÉ ABSOLUE DU NUMÉRO DE QUITTANCE : Un numéro officiel de quittance (ex: `QUITT-2026-6178`) est STRICTEMENT UNIQUE à travers toute la plateforme. Il ne peut JAMAIS exister deux entrées ou deux lignes pour un même encaissement dans le suivi des loyers, quel que soit le canal de synchronisation (client `localStorage`, serveur `api/sync` ou cache). Tout doublon détecté par numéro de quittance ou référence de transaction doit être automatiquement fusionné en une seule entité.**  
> **2. PROHIBITION TOTALE DES FAUX NUMÉROS DE TÉLÉPHONE : Aucun numéro de contact factice ou placeholder (ex: `+229 01 67 00 00 00`) ne doit subsister sur la plateforme. Toutes les fiches locataires et leurs quittances rattachées doivent obligatoirement utiliser leur numéro de téléphone certifié réel (ex: `+229 01 60 91 58 49` pour Sonagnon Maurice KPINKOU).**

### 1. Analyse de la Défaillance Corrigée
1. **Origine du Dédoublement :**
   - Lorsqu'un bailleur enregistre manuellement un encaissement dans `QuickActionModal`, une transaction est créée localement dans `localStorage` (avec un identifiant horodaté `pay-...` et le vrai numéro du locataire).
   - Lors de la synchronisation serveur, si un enregistrement existait avec un identifiant différent (`pay-enc-6178`), le système indexait uniquement par `id`, créant ainsi deux lignes identiques pour le même numéro de quittance (`QUITT-2026-6178`).
2. **Origine du Faux Numéro :**
   - Les fichiers initiaux de base de données contenaient un placeholder `+229 01 67 00 00 00` qui polluait l'une des deux entrées lors du rafraîchissement.

### 2. Règles Techniques d'Implémentation Universelle
1. **Moteur Universel de Déduplication (`deduplicatePayments`) :**
   - Implémenté dans `PaymentService.ts` et appliqué systématiquement avant tout rendu sur le Dashboard (`/dashboard`) et le Suivi des Règlements (`/payments`) via `RecentPaymentsTable.tsx`.
   - Indexation tripartite prioritaire :
     1. Clé primaire : `receiptNumber` normalisé (insensible à la casse).
     2. Clé secondaire : `transactionRef` si existante ($\ge 6$ caractères).
     3. Clé tertiaire : `id`.
2. **Résolution & Priorité de Fusion :**
   - En cas de détection de doublons :
     - Le numéro de téléphone réel et non-placeholder est systématiquement conservé.
     - L'avatar photo authentique du locataire est préservé.
     - L'adresse complète avec mention du Quartier est maintenue.
     - Le tableau nettoyé est automatiquement réécrit dans `localStorage` pour purger définitivement les doublons du navigateur.

---

## 45. Règle d'Or de Mise à Jour d'Identifiant de Connexion, Scellement d'Email & Préservation Absolue du Matricule (Cas LOCA-MAT-BJ-38300 / Olouwatoyin Richard ODJE)

> **RÈGLE FONDAMENTALE D'INTÉGRITÉ DES IDENTIFIANTS & PÉRENNITÉ DES MATRICULES LOCATAIRES**  
> **Lorsqu'un utilisateur (notamment un locataire sous contrat ou en attente de signature) met à jour son adresse email de contact et de connexion :**  
> 1. **Son matricule officiel unique certifié (ex: `LOCA-MAT-BJ-38300`) demeure strictement immuable, scellé et inaltérable. Il ne doit sous aucun prétexte être régénéré ni modifié lors d'un changement d'adresse email.**  
> 2. **La nouvelle adresse email (ex: `odjerichard02@gmail.com`) remplace l'ancienne (`odjetoyin@gmail.com`) sur l'ensemble de la chaîne applicative : fiche utilisateur (`data/users.json`), registre des locataires (`data/registered_tenants.json`), contrats de baux en cours ou en attente (`data/leases.json`), services d'authentification (`AuthService`) et points d'accès API (`/api/auth/users`, `/api/sync`).**  
> 3. **L'utilisateur conserve intégralement son mot de passe existant et doit pouvoir se connecter immédiatement et indifféremment avec sa nouvelle adresse email, son matricule officiel ou son numéro de téléphone certifié.**

---

### 1. Cas Canonique Scellé du Locataire Olouwatoyin Richard ODJE
- **Identité officielle :** `Olouwatoyin Richard ODJE` (Prénom : `Olouwatoyin Richard`, Nom : `ODJE`)
- **Matricule officiel scellé :** `LOCA-MAT-BJ-38300` (code pays `BJ`)
- **Nouvelle adresse email officielle de connexion :** `odjerichard02@gmail.com`
- **Ancienne adresse migrée :** `odjetoyin@gmail.com`
- **Numéro de téléphone certifié :** `+229 01 62 81 44 17`
- **Contrat de bail associé :** `BAIL-2026-762` (*Chambre salon sanitaire avec couloir*, Quartier Donou/Wakpleta, Allada, Bénin)
- **Authentification garantie :** Connexion acceptée via `odjerichard02@gmail.com`, `LOCA-MAT-BJ-38300` ou `+229 01 62 81 44 17` avec son mot de passe existant (mot de passe initialisé `Richard@2026`).

### 2. Mécanisme de Migration Automatique & Tolérance Multi-Stores
- **Détection & Remplacement Automatique :** Si une ancienne session ou un cache local navigateur contient encore `odjetoyin@gmail.com`, `AuthService.getRegisteredUsers()` et `AuthService.getCurrentUser()` procèdent instantanément à la migration vers `odjerichard02@gmail.com` et `LOCA-MAT-BJ-38300`, en préservant le mot de passe utilisateur.
- **Liaison Immédiate au Bail & Quittances :** Le bail `BAIL-2026-762` et l'ensemble de ses annexes contractuelles sont formellement rattachés à `tenantEmail: 'odjerichard02@gmail.com'` et `tenantMatricule: 'LOCA-MAT-BJ-38300'`, garantissant l'accès immédiat à la contresignature sur l'Espace Résident (`/portal`).

---

## 46. Règle d'Or de Synchronisation Instantanée Mobile, Interdiction Absolue des Données Fictives & Ergonomie Mobile First

> **DIRECTIVE MAJEURE DE PRODUCTION, D'INTÉGRITÉ DES DONNÉES & D'EXPÉRIENCE MOBILE ANDROID / TWA**  
> 1. **Synchronisation Automatique & Instantanée Multi-Appareils :** L'Espace Bailleur sur application mobile Android doit refléter sans aucun temps de latence les baux contresignés par les locataires. Les routes `/leases`, `/dashboard`, `/tenants` et l'en-tête global `Header` déclenchent obligatoirement un cycle `SyncService.sync(true)` dès leur montage et à chaque retour au premier plan (`visibilitychange`), garantissant l'état "Contresigné & Actif" immédiat (ex: `BAIL-2026-643` signé par Sonagnon Maurice KPINKOU).  
> 2. **Prohibition Absolue des Données Fictives & Préservation Sacrée des Données Saisies :** La plateforme opérant en production réelle, aucun modèle d'IA, script ou composant ne doit écraser, altérer ou substituer des données réelles par des valeurs fictives ou démo (notamment bannie toute référence fictive à "Haie Vive Cotonou" pour les biens réels de M. VOGLOSSOU JOHANE situés à **Allada** dans les quartiers Dogoudo et Donou/Wakpleta). Les données saisies doivent être conservées à 100 % telles que configurées.  
> 3. **Pérennité du Statut d'Abonnement Formule Pro :** Le compte bailleur de M. VOGLOSSOU JOHANE (`usr-bailleur-voglossou` / `jobovog@gmail.com` / `LOCA-MAT-BJ-84291`) bénéficie de la Formule Entreprise & Pro (`plan: 'pro'`) de manière inconditionnelle, scellée et garantie sur tout appareil et navigateur dès la première ouverture.  
> 4. **Ergonomie 100 % Mobile First & Bannissement des Débordements Horizontaux :** Les conteneurs racines, barres d'outils et sélecteurs de filtre doivent respecter rigoureusement la largeur du viewport mobile (`overflow-x-hidden`, `flex-col sm:flex-row`, troncature adaptative des en-têtes) pour éliminer tout espace vide latéral ou défilement horizontal indésirable.

---

### 1. Synchronisation Bidirectionnelle Automatique sur Mobile Android
- **Problème résolu :** Sur smartphone Android (TWA / Chrome Mobile), le stockage local pouvait rester désynchronisé du serveur lors d'actions réalisées depuis un autre appareil (ex: signature d'un bail par un preneur).
- **Architecture de remédiation :**
  - Appel systématique à `SyncService.sync(true)` dès le chargement des pages `/leases`, `/dashboard` et `/tenants`.
  - Écoute active de l'événement `visibilitychange` : dès que l'utilisateur déverrouille son smartphone ou revient sur l'application, une synchronisation est immédiatement déclenchée.
  - Actualisation automatique des baux, notifications, fiches locataires et compteurs sans nécessiter de rechargement manuel de la page.

### 2. Bannissement des Données Fictives & Localisation Réelle Allada
- **Problème résolu :** Des valeurs de test issues des prototypes initiaux ("Quartier Haie Vive, Cotonou, Bénin", "Proche Pavé Haie Vive") réapparaissaient sur la fiche du preneur Jojo VOG.
- **Règles d'or applicables :**
  - Interdiction stricte de coder en dur des adresses fictives ou des fallbacks forcés.
  - Localisation scellée des biens de M. VOGLOSSOU JOHANE à **Allada, Bénin** (`Quartier Dogoudo, Allada, Bénin` pour `prop-voglossou-cotonou-01` et `BAIL-2026-421`, `Quartier Donou/Wakpleta, Allada, Bénin` pour les lots associés).
  - Respect scrupuleux de l'intégrité de toutes les données saisies par les utilisateurs de la plateforme.

### 3. Statut Formule Pro Garanti pour VOGLOSSOU JOHANE
- `PlanService.getUserSubscription()` garantit l'attribution prioritaire du plan `'pro'` pour l'identifiant `usr-bailleur-voglossou` (`jobovog@gmail.com` / `LOCA-MAT-BJ-84291`).
- En cas de première connexion sur un nouvel appareil mobile (où le `localStorage` est vierge), le système initialise et scelle immédiatement la Formule Entreprise & Pro dans le stockage local et met à jour l'en-tête utilisateur sans afficher de forfait "Découverte".

### 4. Directives d'Affichage Responsive Mobile First
- **Conteneurs racines :** Utilisation systématique de `w-full max-w-full overflow-x-hidden`.
- **Barres de filtres & recherche :** Disposition `flex-col sm:flex-row items-stretch sm:items-center gap-2` avec `w-full sm:w-auto` sur les éléments `<select>` et `<input>` pour ne jamais déborder hors de la largeur d'écran (360px - 412px).
- **Titres de navigation :** Troncature intelligente dans l'en-tête (`truncate max-w-[125px] xs:max-w-[180px] sm:max-w-none`) pour garantir que les icônes de recherche, notification et profil restent parfaitement alignées et visibles sans créer de marge blanche à droite.

---

## 47. Règle d'Or d'Association Visible des Quittances & Consultation Directe sur Mobile (Web, Android & TWA)

> **DIRECTIVE MAJEURE D'ERGONOMIE MOBILE & DE GESTION DES QUITTANCES OFFICIELLES**  
> 1. **Association Visuelle Systématique de la Quittance :** Sur écran smartphone, tablette et application Android, chaque fiche de règlement affichée dans la liste des opérations (`/payments` et `/dashboard` via `RecentPaymentsTable`) doit impérativement afficher la quittance officielle associée avec son numéro certifié (ex: `QUITT-2026-6178` ou `LOCA-QUITT-BJ-114409497`) et son sceau d'authenticité (`Scellée ✓`).  
> 2. **Bouton Haute Visibilité "Consulter Quittance" :** Chaque carte mobile de transaction soldée doit comporter un bouton d'action explicite avec icône officielle de quittance (`Consulter Quittance`), permettant au bailleur d'ouvrir instantanément la modale haute fidélité (`ReceiptModal`) sans ambiguïté.  
> 3. **Téléchargement Instantané PDF en 1 Clic :** Un bouton direct de téléchargement PDF (`Download`) est systématiquement adjoint sur la carte mobile pour générer et enregistrer la quittance certifiée A4 vectorielle avec QR Code scellé et cachet officiel directement dans la mémoire du smartphone.  
> 4. **Conception Responsive Fluide de la Modale de Quittance :** La modale d'affichage de la quittance (`ReceiptModal`) adapte automatiquement ses marges, paddings et boutons (`p-4 sm:p-8`, `max-h-[94vh]`, boutons extensibles `w-full sm:w-auto`) pour garantir une lecture claire, un défilement vertical fluide et l'absence totale de tout débordement horizontal.

---

### 1. Composants et Cartes Concernés
- **Module Suivi des Règlements & Quittances (`/payments`) :** Vue liste mobile adaptée avec carte enrichie (locataire, désignation du bien, lot loué, montant perçu, période couverte, moyen de paiement, numéro officiel de quittance et boutons d'action).
- **Dashboard Bailleur (`/dashboard`) :** Section *Opérations & Suivi des Loyers* utilisant le composant universel `RecentPaymentsTable`.
- **Modale de Consultation Haute Fidélité (`ReceiptModal`) :** Affichage optimisé sur écran tactile avec QR Code de vérification publique, cachet officiel `LocagestionOfficialStamp`, mentions légales conformes UEMOA/CEMAC/OHADA et boutons d'impression et d'export PDF.

### 2. Actions Disponibles sur Mobile pour le Bailleur
- **Clic n'importe où sur la carte :** Ouverture directe de la modale de quittance (`onSelectPayment`).
- **Clic sur le bouton "Consulter" :** Ouverture ciblée de la modale officielle.
- **Clic sur le bouton "Télécharger PDF" :** Génération immédiate en arrière-plan via `generateReceiptPDF` et téléchargement dans les fichiers du smartphone.
- **Pour les loyers en retard (`en_retard`) :** Substitution dynamique du bouton de quittance par le bouton de relance immédiate WhatsApp (`Relancer WhatsApp`).

---

## 48. Règle d'Or de Sécurité Serveur, Zéro Secret en Dur, Protection Anti-Backdoor & En-têtes HTTP

> **DIRECTIVE ABSOLUE DE SÉCURITÉ APPLICATIVE & API**
> 1. **Zéro Secret Codé en Dur :** Aucune clé API (`FEDAPAY_SECRET_KEY`), aucun mot de passe SMTP (`SMTP_PASS`) ni aucun mot de passe administrateur ne doit être écrit en dur comme fallback dans le code source. Toute variable sensible est lue exclusivement depuis `process.env.*`.
> 2. **Zéro Fuite de Mots de Passe sur les API :** `GET /api/sync` et `GET /api/auth/users` appliquent systématiquement `sanitizeUserForClient()` (champ `password` supprimé) et **n'exposent jamais** `adminPassword`. Toute modification de `admin.json` exige une session serveur signée `role === 'admin'` (cookie `HttpOnly` HMAC-SHA256 délivré par `/api/auth/session`).
> 3. **Suppression Définitive des Backdoors & Validation OTP Serveur :**
>    - Interdiction formelle des codes universels de secours (`849201`, `123456`) et des mots de passe triviaux Super-Admin (`admin`, `admin123`, `Admin123!`).
>    - Les codes OTP sont générés exclusivement côté serveur (`crypto.randomInt(100000, 999999)`), valables 15 minutes, à **usage unique** (consommés immédiatement à la vérification).
>    - `/auth/verify` valide impérativement `email` + `code` côté serveur (`/api/auth/send-verification`, `action: 'verify'`) avant toute confirmation.
> 4. **Protection Anti-Injection, Anti-Open Redirect & En-têtes HTTP (`next.config.mjs` & `middleware.ts`) :**
>    - `middleware.ts` n'autorise la redirection `www.` que sur liste blanche stricte `www.locagestion.site` → `https://locagestion.site`.
>    - Aucune exécution shell (`osascript` / `child_process`) dans les routes API ; échappement HTML (`escapeHtml`) dans les emails ; protection CSV Formula Injection (`=`, `+`, `-`, `@`) dans `csv-export.ts`.
>    - `next.config.mjs` impose `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, et Next.js maintenu sur version patchée (`>= 14.2.35`).
>    - L'outil de diagnostic/simulation Pro dans `UpgradePlanModal.tsx` est **strictement réservé au Super-Admin (`user.role === 'admin'`)**.

---

## 49. Règle d'Or d'Intégrité Financière FedaPay, Anti-Rejeu Serveur, Verrou Sérénité & Scellement EDL Entrée / Sortie

> **DIRECTIVE D'INTÉGRITÉ MÉTIER, FINANCIÈRE & ISOLATION MULTI-TENANT**
> 1. **Anti-Rejeu Serveur & Validation Stricte FedaPay (`/api/payments/fedapay`, `FedaPayReturnHandler.tsx`, `FedaPayCheckoutModal.tsx`) :**
>    - `transactionId` validé strictement par `/^\d{1,20}$/`, `callback_url` bornée au domaine officiel `locagestion.site`, devise multi-zone `XOF` (UEMOA) / `XAF` (CEMAC), et mode test `100 FCFA` strictement réservé au Super-Admin authentifié.
>    - Validation par `action: 'redeem'` enregistrant la transaction consommée côté serveur (`redeemed_transactions.json`) avec contrôle obligatoire `paidAmount >= expectedRent` et redirection directe `window.location.href` (évite à la fois le blocage popup mobile et la double émission de quittance).
>    - Préfixe ISO pays exact (`BJ`, `CI`, `SN`, `TG`, `CM`, etc.) et synchronisation immédiate vers `/api/sync`.
> 2. **Verrou Anti-Contournement Formule Sérénité & Sync Multi-Appareils des Abonnements :**
>    - En Formule Sérénité, **tout** encaissement manuel hors-plateforme (espèces, virement ou Mobile Money manuel) est bloqué dans `PlanService.canRecordPaymentMethod`, `QuickActionModal.tsx` et `VerifyPaymentModal.tsx`.
>    - Les abonnements (`userSubscriptions`) et reversements (`payoutRecords`) sont synchronisés via `/api/sync` pour être restaurés sur tout nouvel appareil.
> 3. **États des Lieux Entrée + Sortie Séparés (`inspection-service.ts`) :**
>    - L'EDL d'entrée (`leaseId`) est définitivement scellé à la signature bilatérale (Règle 36).
>    - L'EDL de sortie dispose de sa propre clé dédiée (`${leaseId}:sortie`), permettant sa rédaction contradictoire en fin de bail avant scellement final.
> 4. **Intégrité des Baux, Score de Solvabilité, Incidents & PDF :**
>    - `status === 'supprime'` est définitivement préservé lors de la fusion `/api/sync` et `SyncService`, et la comparaison `reactivatedAt >= resiliatedAt` utilise un parseur de timestamp fiable (ISO + `DD/MM/YYYY HH:mm`).
>    - `TenantScoringService` déduplique les paiements, vérifie mois + année, ne valide que les paiements certifiés (`isVerified || status === 'paye'`) et exclut les baux résiliés/supprimés.
>    - Isolation stricte multi-bailleurs sur les paiements, incidents, notifications (`markNotificationsAsRead` scopé par utilisateur) et profils PDF (`getPdfLandlordProfile` ne fuite jamais les coordonnées d'un autre bailleur ; `generateLeasePDF` imprime le statut réel du bail).
>    - La sonnerie / notification locale `addLandlordNotification` ne se déclenche **jamais** sur l'appareil d'un locataire.

---

## 50. Règle d'Or d'Expérience Nouvel Appareil, Accès Public `/listings` & `/download`, SEO & Anti-Fuite Bande Passante

> **DIRECTIVE VISITEUR VIERGE, SEO & ÉCONOMIE DE QUOTA VERCEL**
> 1. **Routes Publiques Ouvertes Sans Connexion (`space-context.tsx`) :** `/`, `/accueil`, `/listings` (catalogue public d'annonces), `/download` (installation mobile), `/verify/*`, `/privacy`, `/terms`, `/delete-account`, `/auth/*` et `/.well-known/*` sont accessibles directement depuis tout appareil vierge sans redirection forcée vers `/auth/login`.
> 2. **Vérification Publique Légère des Quittances (`/api/receipts/verify`) :** `LandingVerifyWidget.tsx` et `/verify/[code]` interrogent exclusivement `GET /api/receipts/verify?code=...` (retournant un vrai sceau cryptographique SHA-256 calculé côté serveur), sans **jamais** appeler `/api/sync` depuis la Landing Page publique.
> 3. **Zéro Interruption & Zéro Double Polling :**
>    - `LockScreenPushPrompt` ne s'affiche jamais aux visiteurs anonymes.
>    - `GlobalSyncProvider` n'active `SyncService.init()` qu'une fois l'utilisateur connecté, utilise `If-None-Match` / **HTTP 304 Not Modified** sur `/api/version` et ne recharge jamais la page pendant la saisie d'un formulaire.
>    - Tous les intervalles (`Header.tsx`, `Sidebar.tsx`, `/leases`) respectent strictement `document.visibilityState === 'visible'`.
> 4. **SEO, Polices & Navigation Cohérente :**
>    - Pas de `canonical` racine forcé sur les sous-pages ; `openGraph.images` / `twitter.images` actifs (`/feature-graphic-1024x500.png`), `public/favicon.ico` présent, `sitemap.ts` et `robots.ts` nettoyés des routes privées.
>    - Chargement unique des polices (suppression des doublons `@import` dans `globals.css` et `landing.css`), correction typographique `PROPTECH DE L'IMMOBILIER`, logo Bailleur pointant vers `/dashboard`, et suppression du faux fallback `|| 5` sur les baux du dashboard.

---

## 51. Règle d'Or de Conformité Mobile Android TWA / iOS PWA & Google Play Store

> **DIRECTIVE APPLICATION MOBILE, PWA HORS-LIGNE & PLAY STORE**
> 1. **Page Officielle `/download` Opérationnelle :** Tous les liens `https://locagestion.site/download` envoyés par SMS, WhatsApp et Email pointent vers une vraie page d'installation Android (Google Play) & iPhone (Safari PWA) — **zéro erreur 404**.
> 2. **Conformité Google Play Account Deletion & Confidentialité :** `/delete-account` enregistre réellement les demandes via `POST /api/account/delete-request` avec confirmation email ; `/privacy` déclare exhaustivement les pièces d'identité (CNI/CIP/Passeport), photos/vidéos EDL et notifications push ; `/terms` est aligné sur l'exigence IFU des démarcheurs.
> 3. **Ergonomie Tactile & Uploads Mobile :**
>    - Suppression de `capture="environment"` sur les champs d'import de pièces d'identité (`TenantIdentityModal.tsx`, `/leases/new`) afin d'autoriser le choix **Appareil photo OU Galerie**.
>    - Ouverture WhatsApp sécurisée (`noopener,noreferrer` + repli direct si bloqué après `await`) et téléchargement PDF mobile compatible iOS PWA standalone via Web Share API (`navigator.share({ files })`).
>    - Retrait de `maximumScale: 1` (pinch-to-zoom accessible) et configuration `appleWebApp` + `/apple-touch-icon.png`.
> 4. **Service Worker Hors-Ligne & Manifeste Unique :**
>    - `public/sw.js` assure le précachage statique, une page de secours hors-ligne propre, l'exclusion stricte de `/api/*` (préservation HTTP 304) et la validation même-origine sur `notificationclick`.
>    - Source unique `public/manifest.json` (`theme_color: #0e1117`, raccourcis) et source unique `public/.well-known/assetlinks.json` (zéro conflit de route).

---

## 52. Règle d'Or de Persistance Cloud Supabase Dédiée, Stockage Médias Privé & Zéro Split-Brain Vercel

> **DIRECTIVE D'ARCHITECTURE CLOUD PERSISTANTE (SUPABASE PARIS `eu-west-3` ↔ VERCEL `cdg1`)**
> 1. **Projet Supabase Dédié LOCAGESTION :** Toutes les données serveur de LOCAGESTION sont persistées sur le projet Supabase dédié `https://fgxftzoqdclfpmgisyll.supabase.co` (région Europe / Paris), strictement séparé de tout autre projet. Les clés (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`) sont injectées uniquement via variables d'environnement (jamais en dur dans le code source).
> 2. **Zéro Split-Brain & Zéro Perte sur Vercel Serverless (`server-store.ts`) :**
>    - Toutes les collections (`leases`, `users`, `payments`, `verified_payments`, `properties`, `listings`, `incidents`, `inspections`, `conversations`, `notifications`, `landlord_notifications`, `notices`, `registered_tenants`, `security_alerts`, `user_subscriptions`, `landlord_payouts`, `redeemed_transactions`, `reset_codes`, `deletion_requests`, `admin`) sont synchronisées sur le bucket privé chiffré **`locagestion-db`**.
>    - Chaque endpoint API appelle `await hydrateFilesFromCloud(...)` avant lecture/fusion et `await flushPendingCloudWrites()` avant de répondre, garantissant une cohérence absolue entre toutes les instances Lambda Vercel et la pérennité totale après redéploiement ou cold start.
> 3. **Stockage Privé Médias Sensibles (`/api/media/upload` → bucket `locagestion-media`) :**
>    - Les vidéos d'États des Lieux (EDL) et copies de pièces d'identité (CNI, CIP, Passeport) disposent d'un bucket privé dédié **`locagestion-media`** (`public: false`) avec validation MIME/taille serveur (max 25 Mo) et accès par URL signées temporaires.

---

## 53. Règle d'Or d'Affichage Premier Plan Universel du Panneau de Notifications (`React Portal` `z-[9999]`)

> **DIRECTIVE ANTI-MASQUAGE DU MENU DES NOTIFICATIONS (`src/components/layout/Header.tsx`)**
> 1. **Interdiction d'`overflow-hidden` sur `<header>` :** La barre d'en-tête utilise strictement `overflow-visible` et `z-40` afin de ne jamais découper le panneau de notifications ni les badges rouges de la cloche.
> 2. **Rendu Obligatoire via `React Portal` (`document.body`) :** Le popover de notifications (`z-[9999]`) et son backdrop mobile (`z-[9998]`) sont toujours montés via `createPortal(..., document.body)` hors du stacking context créé par `backdrop-blur-md` sur `<header>`.
> 3. **Positionnement Dynamique & Fermeture Universelle :** La position est recalculée dynamiquement sous la cloche (`getBoundingClientRect()`) à l'ouverture, au redimensionnement et au scroll (mobile `left: 12px; right: 12px`, desktop aligné à droite du bouton), avec `max-h-[calc(100dvh-88px)]`, fermeture au clic extérieur et via la touche `Échap`.

---

## 54. Règle d'Or de Priorité d'Affichage & Sélection par Défaut « Saisie directe » dans la Création de Bail

> **DIRECTIVE D'ORDRE & D'ÉTAT INITIAL DES MODES DE SÉLECTION DU BIEN (`src/app/leases/new/page.tsx`)**
> 1. Dans le sélecteur de mode d'identification du logement, le bouton **« Saisie directe (Bien ou Chambre à louer) »** est **obligatoirement affiché en première position** (en haut sur mobile, à gauche sur desktop), **au-dessus** de **« Sélectionner dans mon patrimoine (Biens & Lots) »**.
> 2. **Sélection active par défaut (`'manual'`) :** Le curseur / état initial `propertyMode` est **toujours `'manual'`** (y compris lorsque le bailleur possède déjà des biens dans son patrimoine). Le chargement des propriétés du patrimoine pré-remplit les listes en arrière-plan **sans jamais écraser** `propertyMode` vers `'portfolio'` automatiquement.
> 3. Aucun refactor UI ne doit inverser cet ordre prioritaire ni rebasculer la sélection initiale.

---

## 55. Règle d'Or d'Ergonomie Compacte des 4 Onglets d'État des Lieux sans Défilement (`grid-cols-4`)

> **DIRECTIVE DE VISIBILITÉ SIMULTANÉE DES 4 ONGLETS EDL (`src/components/leases/InspectionModal.tsx`)**
> 1. Les **4 onglets de la modale d'État des Lieux** (`Photos`, `Vidéos`, `Compteurs`, `Réserves` + badges compteurs) doivent être **tous les 4 immédiatement visibles sur une seule ligne sans aucun défilement horizontal**, y compris sur petit écran mobile (≤ 360 px).
> 2. Utilisation obligatoire d'une grille **`grid grid-cols-4`** compacte (libellés courts sur mobile, libellés complets sur desktop `sm:inline`, `min-w-0`, `truncate`, zéro `overflow-x-auto` masquant les onglets 3 et 4).

---

## 56. Règle d'Or de Protection Progressive des Données Personnelles : Masquage en 3 Niveaux du Téléphone Locataire jusqu'à Contresignature

> **DIRECTIVE RGPD / APDP DE CONFIDENTIALITÉ DES COORDONNÉES (`src/lib/privacy/phone-mask.ts`)**
> La visibilité du numéro de téléphone d'un locataire enregistré obéit strictement à **3 paliers immuables** :
> 1. **Palier 1 — Recherche de compte locataire (`/leases/new`) :** Les numéros de téléphone et adresses email sont **totalement masqués** dans la liste déroulante de recherche. **Seuls le nom complet et le matricule (`LOCA-MAT-...`)** sont affichés. La recherche avant signature s'effectue uniquement par matricule et nom/prénom (interdiction d'énumérer des comptes par numéro de téléphone).
> 2. **Palier 2 — Après validation de la sélection / Bail en attente de contresignature (`en_attente_signature`) :** Le numéro de téléphone s'affiche **masqué à moitié** via `maskPhoneNumberHalf()` *(ex. `+229 01 •• •• •• 30`)* dans le badge de confirmation, le champ téléphone verrouillé (`readOnly`), les aperçus de contrat, les PDF provisoires (`/leases/new`, `/leases`, `/tenants`) et la fiche locataire. Les liens `wa.me` / `sms:` ne doivent **jamais** exposer le numéro brut dans l'URL avant contresignature.
> 3. **Palier 3 — Après contresignature effective du bail par le locataire (`isLeaseCountersignedByTenant() === true`) :** Le **numéro de téléphone complet** et le bouton **WhatsApp direct** se débloquent automatiquement pour le bailleur dans la fiche du locataire (`/tenants`) et le contrat signé.

---

## 57. Règle d'Or de la Formule « Bail de 12 mois ou 6 mois » sans Double Comptage (Création de Bail & Portail Locataire)

> **DIRECTIVE DE PAIEMENT FORFAITAIRE SEMESTRIEL / ANNUEL (`src/app/leases/new/page.tsx` & `src/app/portal/page.tsx`)**
> 1. Le champ *« Mois de loyer d'avance (Optionnel) »* est remplacé par **« Bail de 12 mois ou 6 mois (Paiement locataire) »** offrant un sélecteur clair + **3 boutons rapides** : **`Mensuel`** (`0`), **`Bail 6 mois`** (`6`) et **`Bail 12 mois`** (`12`), permettant au locataire de payer soit **6 mois**, soit **12 mois** de loyer (les anciens baux historiques à 1, 2 ou 3 mois restent lus sans altération en édition).
> 2. La sélection de **`Bail 6 mois`** ou **`Bail 12 mois`** synchronise automatiquement `durationMonths` (`'6'` ou `'12'`).
> 3. **Zéro double comptage :** En formule forfaitaire 6 mois ou 12 mois, le 1er mois est inclus dans le forfait (`6 × loyer` ou `12 × loyer`, **jamais** `7` ou `13` mois) ; seules les cautions et charges éventuelles s'y ajoutent.
> 4. Côté **Portail Locataire (`/portal`)**, les raccourcis **`Bail 6 mois`** et **`Bail 12 mois`** sont mis en avant avec leur montant exact en FCFA (`6 × loyer` / `12 × loyer`).

## 58. Règle d'Or de Remontée Automatique en Haut d'Étape dans l'Édition de Contrat (`/leases/new`)

> **DIRECTIVE D'ERGONOMIE DU STEPPER MULTI-ÉTAPES (`src/app/leases/new/page.tsx`)**
> 1. À chaque changement d'étape (`Continuer` ou `Précédent` entre les étapes 1 à 5), la fenêtre et le conteneur principal remontent **automatiquement au tout début** de la nouvelle page (`scrollTo(0, 0)` synchronisé sur `requestAnimationFrame`) afin d'éviter à l'utilisateur de devoir défiler manuellement vers le haut sur mobile ou desktop.
> 2. Le focus clavier/accessibilité est également repositionné proprement en haut de l'étape affichée sans provoquer de décalage brutal.

---

## 59. Règle d'Or Anti-Flash du Badge de Formule & Zéro Affichage `undefinedj`

> **DIRECTIVE DE STABILITÉ VISUELLE DES ABONNEMENTS (`plan-service.ts`, `Header.tsx`, `Sidebar.tsx`, `leases/page.tsx`)**
> 1. **Interdiction du flash `Formule Découverte` → `Pro` :** Lors d'une actualisation ou d'une navigation entre sections, il est **strictement interdit** d'afficher `🌱 Formule Découverte` en fallback tant que `userSub === null` (hydratation en cours).
>    - Pendant le premier rendu SSR/hydratation (`userSub === null`), afficher une **pilule neutre discrète** (`aria-hidden="true"`).
>    - Dès la première hydratation effectuée, un drapeau de module (`hasHydrated*Sub`) lit **synchroniquement** `PlanService.getUserSubscription(userId)` dans `useState` afin que le changement de section affiche immédiatement la bonne formule (`👑 Pro • Actif` / `⚡ Sérénité`) sans flash ni squelette.
> 2. **Résolution d'identité session :** `PlanService.getUserSubscription(userId)` résout automatiquement l'identifiant du compte actif dans `locagestion:auth:session:v1` si `userId` n'est pas encore renseigné.
> 3. **Interdiction de `undefinedj` / `NaNj` :** Le décompte de jours restants n'est affiché que si `typeof userSub.daysRemaining === 'number' && Number.isFinite(userSub.daysRemaining)` ; à défaut, calculer à partir de `activatedAt + 30j` ou afficher **`👑 Formule Pro (Actif)`** (desktop) / **`👑 Pro • Actif`** (mobile).

---

## 60. Règle d'Or du Vrai QR Code Officiel Scannable (ISO 18004) sur les Quittances & Vérification Publique

> **DIRECTIVE D'AUTHENTICITÉ CRYPTOGRAPHIQUE DES QUITTANCES (`ReceiptModal.tsx`, `pdf-download.ts`, `/api/receipts/verify`)**
> 1. **Interdiction absolue d'icônes QR décoratives :** Aucune quittance (écran, impression ou PDF) ne doit utiliser une icône statique (`<QrCode />` de `lucide-react`) à la place d'un vrai QR code.
> 2. **Génération réelle `qrcode` (ISO 18004) :**
>    - **Modale écran (`ReceiptModal.tsx`) :** QR code noir sur blanc (`#000000` / `#ffffff`, `width: 280`, `margin: 2`, `errorCorrectionLevel: 'M'`, rendu `pixelated`, taille minimale `w-24 h-24 sm:w-28 sm:h-28`) encodant `https://locagestion.site/verify/${encodeURIComponent(verifyCode)}`, également **cliquable** (`<a target="_blank">`).
>    - **PDF A4 (`pdf-download.ts`) :** QR code haute netteté (`width: 320`, `margin: 2`, fond blanc encadré) avec annotation hypertexte PDF `doc.link(...)` cliquable sur le QR code et l'URL.
> 3. **Vérification publique multi-appareils (`/api/receipts/verify` & `/verify/[code]`) :** Hydratation cloud Supabase (`verified_payments.json`, `payments.json`, `leases.json`), correspondance normalisée (`matchPaymentByCode`, `receiptNumber`, `id`, `transactionRef`), prise en charge de `paidDate` et `paymentDate`, et reconnaissance des statuts `paye`, `paid`, `valide` et `approved`.

---

## 61. Règle d'Or de Capture Mobile EDL (Choix Explicite Caméra / Galerie) & Interdiction des Exemples Fictifs

> **DIRECTIVE D'ERGONOMIE TERRAIN DES ÉTATS DES LIEUX (`src/components/leases/InspectionModal.tsx`)**
> 1. **Double choix explicite sur mobile (Photos & Vidéos) :**
>    - **Photos :** Deux boutons dédiés côte à côte — **`Prendre photo`** (`<input accept="image/*" capture="environment" />`, caméra arrière directe) et **`Galerie`** (`<input accept="image/*" multiple />` sans `capture`, import multi-sélection). Réinitialisation systématique des deux refs après import.
>    - **Vidéos :** Même double choix explicite — **`Filmer vidéo`** (`capture="environment"`) et **`Galerie`** (sans `capture`).
> 2. **Suppression définitive des pièces types fictives :** Le bloc *« Ajout instantané de pièces types (Exemples de référence) »* et ses photos stock Unsplash (`handleAddPresetPhoto`) sont **strictement interdits et supprimés**. Un état des lieux contradictoire ne contient que des preuves réelles du logement.

---

## 62. Règle d'Or de Fiabilité & Transparence des Notifications Email & SMS de Transmission de Bail

> **DIRECTIVE DE DISPATCH MULTICANAL HONNÊTE (`notification-dispatch-service.ts`, `/api/notifications/send`, `TransmitLeaseModal.tsx`, `leases/new/page.tsx`, `tenants/page.tsx`)**
> 1. **Préfixe international `+` obligatoire dans `buildSmsUri` :** Tous les liens `sms:` incluent le `+` international (`sms:+229...?body=...`) afin de garantir le routage SMS sur Android et iOS.
> 2. **Respect strict des cases cochées & hygiène serveur (`/api/notifications/send`) :**
>    - Prise en compte des drapeaux `sendEmail` et `sendSms`, `.trim()` sur toutes les variables d'environnement (`SMTP_*`, `RESEND_*`, `TWILIO_*`, `TERMII_*`, `BREVO_*`), validation regex des adresses email, `replyTo` pointant vers l'email du bailleur, timeouts SMTP (`10–15 s`), et journalisation console propre sur Vercel (jamais d'écriture `fs.mkdirSync` en lecture seule sous `process.env.VERCEL`).
>    - Support multi-passerelles SMS serveur prêt à l'emploi : **Twilio**, **Termii** et **Brevo Transactional SMS** dès injection des variables d'environnement Vercel.
> 3. **Aucune redirection forcée & statut honnête (`TransmitLeaseModal.tsx`) :**
>    - `autoOpenWhatsApp` vaut `false` par défaut afin de ne jamais éjecter le bailleur de l'application mobile avant qu'il voie le statut d'envoi.
>    - Les statuts et toasts (`tenants/page.tsx` inclus) reflètent strictement la réalité serveur : email livré (avec rappel de vérifier les spams) ou erreur exacte + bouton **`Réessayer`**, et distinction claire entre SMS serveur automatique et envoi manuel 1-clic (`WhatsApp` / `SMS Direct`) lorsqu'aucune passerelle SMS n'est configurée.
>    - Respect du masquage progressif du numéro de téléphone (Règle 56) dans l'interface et les liens avant contresignature.

---

## 63. Règle d'Or de la Formule « Bail » (6 mois / 12 mois) dans la Publication & l'Édition d'Annonces Tous Espaces

> **DIRECTIVE D'HARMONISATION ANNONCES ↔ CONTRATS (`PublishListingModal.tsx`, `EditListingModal.tsx`, `src/lib/money/format.ts`, `leases/new/page.tsx`)**
> 1. Dans tous les espaces autorisés à publier ou modifier une annonce (**Bailleur** et **Démarcheur**), le champ *« Avance sur Loyer »* est remplacé par **`Bail`** proposant un sélecteur + **3 boutons rapides** : **`Mensuel`** (`0`), **`Bail 6 mois`** (`6`) et **`Bail 12 mois`** (`12`). Les anciennes annonces à 1, 2, 3 ou 4 mois restent lisibles sans erreur lors de l'édition.
> 2. **Zéro double comptage dans `computeEntryCost()` :** Lorsque `advanceMonths === 6 || advanceMonths === 12`, le 1er mois de loyer est **déjà inclus** dans le forfait (`firstRentAmount = includeFirstRent ? charges : 0`) et la formule affiche **`bail 6 mois`** ou **`bail 12 mois`** (avec mention *« Inclus »* sur la ligne du 1er loyer).
> 3. La liaison d'une annonce en `Bail 6 mois` ou `Bail 12 mois` dans `/leases/new` aligne automatiquement `durationMonths` sur `'6'` ou `'12'`.

## 64. Règle d'Or Anti-FOUT & Sous-Ensemble Optimisé `Material Symbols Outlined` (Zéro Ligatures Anglaises Brutes sur la Landing Page)

> **DIRECTIVE DE PERFORMANCE & DE PROPRETÉ VISUELLE AU PREMIER CHARGEMENT (`src/app/layout.tsx`, `src/styles/landing.css`, `public/sw.js`)**
> 1. **Interdiction absolue de charger la police complète (~4 Mo) :** La feuille Google Fonts `Material Symbols Outlined` doit **toujours** être chargée en sous-ensemble strict via `&icon_names=...` (axes limités à `opsz,wght,FILL,GRAD@24,400,0..1,0`, soit ~**11 Ko** au lieu de **4,03 Mo**, **−99,72 %**) et avec **`&display=block`**, servie depuis le CDN Google (`0` octet sur le quota Vercel).
> 2. **Ordre alphabétique strict de `MATERIAL_SYMBOLS_ICONS` :** Toute nouvelle icône `<span className="material-symbols-outlined">nom_icone</span>` ajoutée dans le code **DOIT** être inscrite par ordre alphabétique strict dans `MATERIAL_SYMBOLS_ICONS` (`src/app/layout.tsx`), condition requise par l'API Google Fonts `icon_names`.
> 3. **Triple verrou anti-écritures temporaires (FOUT) :**
>    - **Verrou 1 (`&display=block`)** : le navigateur bloque l'affichage de texte de secours pendant le téléchargement de la police.
>    - **Verrou 2 (boîte figée `1em × 1em`)** : `.material-symbols-outlined` impose `width: 1em; height: 1em; overflow: hidden; display: inline-flex; flex-shrink: 0;` afin d'empêcher tout décalage de mise en page (CLS).
>    - **Verrou 3 (garde synchrone `data-ms-icons`)** : le script en `<head>` applique `data-ms-icons="loading"` (`color: transparent !important; opacity: 0; user-select: none;`) tant que `document.fonts` ne confirme pas `status === 'loaded'` pour `'Material Symbols Outlined'`, puis bascule vers `data-ms-icons="ready"` (transition `120 ms`). Ainsi, même sur un tout nouvel appareil, un rafraîchissement forcé ou une connexion 2G/hors-ligne (> 3 s), **aucun nom de ligature anglais brut** (`contract_delete`, `verified_user`, `account_balance`, `qr_code_2`, `point_of_sale`, etc.) n'apparaît jamais à l'écran.

---

## 65. Règle d'Or du Libellé Français « Accéder à mon compte » sur la Landing Page

> **DIRECTIVE TERMINOLOGIQUE & ERGONOMIE MOBILE (`src/components/landing/LandingHeader.tsx`)**
> 1. Sur la landing page (`/` et `/accueil`), le bouton principal de l'en-tête et du menu mobile pour un bailleur connecté affiche obligatoirement **« Accéder à mon compte »** (destination `/dashboard`) et **jamais** l'anglicisme *« Dashboard »* ni un intitulé technique.
> 2. L'en-tête mobile conserve une typographie et des espacements compacts (`text-[10px] sm:text-[13px]`, `whitespace-nowrap`, `shrink-0`) permettant au bouton menu, au logo `LOCAGESTION` et à la pilule **« Accéder à mon compte »** de tenir proprement sur **une seule ligne** dès **360 px** de largeur, avec `suppressHydrationWarning` pour éviter tout avertissement d'hydratation SSR/client.

---
*Document scellé et maintenu pour le projet LOCAGESTION.*

