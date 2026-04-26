import React, { useState } from 'react';

// Types et Interfaces
interface DangerAerodrome {
  id: string;
  numero: string;
  danger: string;
  categorie: string;
  impact: number;
  impactNiveau: string;
  probabilite: number;
  probabiliteNiveau: string;
  indiceRisque: number;
  criticite: string;
  planAction: string;
  piloteAction: string;
  dateOuverture: string;
  dateCloture: string;
  suiviAction: string;
  statut: 'Ouvert' | 'En cours' | 'Fermé';
  photo?: string;
}

interface Audit {
  id: string;
  titre: string;
  date: string;
  auditeur: string;
  statut: 'Ouvert' | 'En cours' | 'Fermé';
  conformite: number;
  observations: number;
}

interface Formation {
  id: string;
  titre: string;
  date: string;
  formateur: string;
  participants: number;
  statut: 'Ouvert' | 'En cours' | 'Fermé';
  type: string;
}

// Données initiales - 50 dangers classifiés par catégorie et criticité
const dangersInitiaux: DangerAerodrome[] = [
  // === CRITICITÉ INACCEPTABLE (17-25) ===
  { id: '1', numero: 'DGR-2026-001', danger: 'Collision aéronef-véhicule sur aire de mouvement', categorie: 'Opérations au Sol', impact: 5, impactNiveau: 'Catastrophique', probabilite: 4, probabiliteNiveau: 'Probable', indiceRisque: 20, criticite: 'Inacceptable', planAction: 'Installation système A-SMGCS, formation renforcée, procédures de crossing revue', piloteAction: 'Chef de Service Exploitation', dateOuverture: '2026-01-15', dateCloture: '2026-06-30', suiviAction: 'En cours - 60% réalisé', statut: 'En cours', photo: '' },
  { id: '2', numero: 'DGR-2026-002', danger: 'Intrusion piste non autorisée (Runway Incursion)', categorie: 'Pistes et Taxiways', impact: 5, impactNiveau: 'Catastrophique', probabilite: 4, probabiliteNiveau: 'Probable', indiceRisque: 20, criticite: 'Inacceptable', planAction: 'Barrières physiques, alarmes intrusion, formation ATC renforcée', piloteAction: 'Chef de Service Contrôle Aérien', dateOuverture: '2026-01-10', dateCloture: '2026-05-31', suiviAction: 'En cours - 75% réalisé', statut: 'En cours', photo: '' },
  
  // === CRITICITÉ ÉLEVÉE (10-16) ===
  { id: '6', numero: 'DGR-2026-006', danger: 'FOD sur piste provoquant dommages aéronef', categorie: 'Pistes et Taxiways', impact: 4, impactNiveau: 'Dangereux', probabilite: 4, probabiliteNiveau: 'Probable', indiceRisque: 16, criticite: 'Élevé', planAction: 'Inspections FOD 4x/jour, balayeuses automatiques, sensibilisation personnel', piloteAction: 'Chef de Service Pistes', dateOuverture: '2026-01-20', dateCloture: '2026-04-30', suiviAction: 'En cours - 80% réalisé', statut: 'En cours', photo: '' },
  { id: '7', numero: 'DGR-2026-007', danger: 'Birdstrike multiple lors décollage/atterrissage', categorie: 'Environnement', impact: 4, impactNiveau: 'Dangereux', probabilite: 4, probabiliteNiveau: 'Probable', indiceRisque: 16, criticite: 'Élevé', planAction: 'Programme gestion faune, effarouchement actif, drainage zones humides', piloteAction: 'Responsable Environnement', dateOuverture: '2026-02-10', dateCloture: '2026-06-30', suiviAction: 'En cours - 55% réalisé', statut: 'En cours', photo: '' },
  { id: '8', numero: 'DGR-2026-008', danger: 'Éclairage piste défectueux la nuit', categorie: 'Pistes et Taxiways', impact: 4, impactNiveau: 'Dangereux', probabilite: 4, probabiliteNiveau: 'Probable', indiceRisque: 16, criticite: 'Élevé', planAction: 'Maintenance préventive hebdomadaire, stock pièces rechange, backup générateur', piloteAction: 'Chef de Service Maintenance', dateOuverture: '2026-01-25', dateCloture: '2026-03-31', suiviAction: 'Terminé', statut: 'Fermé', photo: '' },
  { id: '9', numero: 'DGR-2026-009', danger: 'Vent de sable (Chergui) réduisant visibilité < 500m', categorie: 'Environnement', impact: 4, impactNiveau: 'Dangereux', probabilite: 4, probabiliteNiveau: 'Probable', indiceRisque: 16, criticite: 'Élevé', planAction: 'Procédures opérations basse visibilité, formation équipages, systèmes ILS CAT III', piloteAction: 'Chef de Service Opérations', dateOuverture: '2026-03-01', dateCloture: '2026-05-31', suiviAction: 'En cours - 30% réalisé', statut: 'En cours', photo: '' },
  { id: '10', numero: 'DGR-2026-010', danger: 'Fatigue critique personnel ATC', categorie: 'Facteurs Humains', impact: 4, impactNiveau: 'Dangereux', probabilite: 4, probabiliteNiveau: 'Probable', indiceRisque: 16, criticite: 'Élevé', planAction: 'Rotation équipes 6h max, pauses obligatoires, surveillance fatigue', piloteAction: 'Chef de Service Contrôle Aérien', dateOuverture: '2026-02-15', dateCloture: '2026-04-30', suiviAction: 'En cours - 65% réalisé', statut: 'En cours', photo: '' },
  { id: '11', numero: 'DGR-2026-011', danger: 'Dégradation revêtement piste (FOD interne)', categorie: 'Pistes et Taxiways', impact: 4, impactNiveau: 'Dangereux', probabilite: 3, probabiliteNiveau: 'Éloigné', indiceRisque: 12, criticite: 'Élevé', planAction: 'Inspections quotidiennes, réparations immédiates, audit annuel revêtement', piloteAction: 'Chef de Service Infrastructure', dateOuverture: '2026-01-12', dateCloture: '2026-07-31', suiviAction: 'En cours - 45% réalisé', statut: 'En cours', photo: '' },
  { id: '12', numero: 'DGR-2026-012', danger: 'Perte communication radio tour-aéronef', categorie: 'Contrôle Aérien', impact: 4, impactNiveau: 'Dangereux', probabilite: 3, probabiliteNiveau: 'Éloigné', indiceRisque: 12, criticite: 'Élevé', planAction: 'Systèmes radio redondants, procédures perte comms, formation ATC', piloteAction: 'Superviseur ATC', dateOuverture: '2026-02-20', dateCloture: '2026-05-15', suiviAction: 'En cours - 50% réalisé', statut: 'En cours', photo: '' },
  { id: '13', numero: 'DGR-2026-013', danger: 'Incendie aéronef au parking', categorie: 'Opérations au Sol', impact: 4, impactNiveau: 'Dangereux', probabilite: 3, probabiliteNiveau: 'Éloigné', indiceRisque: 12, criticite: 'Élevé', planAction: 'Extincteurs proximite, formation pompiers aéroportuaires, exercices trimestriels', piloteAction: 'Chef SSLIA', dateOuverture: '2026-01-08', dateCloture: '2026-06-30', suiviAction: 'En cours - 70% réalisé', statut: 'En cours', photo: '' },
  { id: '14', numero: 'DGR-2026-014', danger: 'Erreur de clairance ATC (conflit trafic)', categorie: 'Contrôle Aérien', impact: 5, impactNiveau: 'Catastrophique', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 10, criticite: 'Élevé', planAction: 'Double validation clairances, systèmes anti-conflit, formation continue', piloteAction: 'Chef de Service Contrôle Aérien', dateOuverture: '2026-03-05', dateCloture: '2026-08-31', suiviAction: 'Planifié', statut: 'Ouvert', photo: '' },
  { id: '15', numero: 'DGR-2026-015', danger: 'Défaillance ILS catégorie précise', categorie: 'Navigation', impact: 4, impactNiveau: 'Dangereux', probabilite: 3, probabiliteNiveau: 'Éloigné', indiceRisque: 12, criticite: 'Élevé', planAction: 'Maintenance préventive mensuelle, calibration trimestrielle, backup VOR', piloteAction: 'Responsable Navigation', dateOuverture: '2026-02-01', dateCloture: '2026-04-30', suiviAction: 'En cours - 60% réalisé', statut: 'En cours', photo: '' },
  
  // === CRITICITÉ MOYENNE (5-9) ===
  { id: '16', numero: 'DGR-2026-016', danger: 'Signalisation taxiway effacée ou confuse', categorie: 'Pistes et Taxiways', impact: 3, impactNiveau: 'Majeur', probabilite: 3, probabiliteNiveau: 'Éloigné', indiceRisque: 9, criticite: 'Moyen', planAction: 'Repeignage annuel, inspections hebdomadaires, photos référence', piloteAction: 'Chef de Service Pistes', dateOuverture: '2026-01-18', dateCloture: '2026-03-31', suiviAction: 'Terminé', statut: 'Fermé', photo: '' },
  { id: '17', numero: 'DGR-2026-017', danger: 'Retard formation sécurité personnel handling', categorie: 'Facteurs Humains', impact: 3, impactNiveau: 'Majeur', probabilite: 3, probabiliteNiveau: 'Éloigné', indiceRisque: 9, criticite: 'Moyen', planAction: 'Planning formation trimestriel, tracking RH, sessions rattrapage', piloteAction: 'Responsable Formation', dateOuverture: '2026-02-12', dateCloture: '2026-05-31', suiviAction: 'En cours - 40% réalisé', statut: 'En cours', photo: '' },
  { id: '18', numero: 'DGR-2026-018', danger: 'Drainage piste insuffisant (risque aquaplaning)', categorie: 'Pistes et Taxiways', impact: 4, impactNiveau: 'Dangereux', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 8, criticite: 'Moyen', planAction: 'Inspections après pluie, curage caniveaux, travaux drainage', piloteAction: 'Chef de Service Infrastructure', dateOuverture: '2026-01-22', dateCloture: '2026-06-30', suiviAction: 'En cours - 35% réalisé', statut: 'En cours', photo: '' },
  { id: '19', numero: 'DGR-2026-019', danger: 'Équipement SSLIA incomplet ou expiré', categorie: 'Sécurité Incendie', impact: 3, impactNiveau: 'Majeur', probabilite: 3, probabiliteNiveau: 'Éloigné', indiceRisque: 9, criticite: 'Moyen', planAction: 'Inventaire mensuel, vérifications dates péremption, commandes anticipées', piloteAction: 'Responsable Matériel SSLIA', dateOuverture: '2026-02-05', dateCloture: '2026-04-30', suiviAction: 'En cours - 75% réalisé', statut: 'En cours', photo: '' },
  { id: '20', numero: 'DGR-2026-020', danger: 'Intrusion personnes non autorisées zone réservée', categorie: 'Sûreté', impact: 3, impactNiveau: 'Majeur', probabilite: 3, probabiliteNiveau: 'Éloigné', indiceRisque: 9, criticite: 'Moyen', planAction: 'Renforcement clôtures, patrouilles aléatoires, badges RFID', piloteAction: 'Chef de Service Sûreté', dateOuverture: '2026-01-30', dateCloture: '2026-05-31', suiviAction: 'En cours - 55% réalisé', statut: 'En cours', photo: '' },
  { id: '21', numero: 'DGR-2026-021', danger: 'Non-respect procédures chargement cargaison', categorie: 'Opérations au Sol', impact: 3, impactNiveau: 'Majeur', probabilite: 3, probabiliteNiveau: 'Éloigné', indiceRisque: 9, criticite: 'Moyen', planAction: 'Audits inopinés, formation handlers, checklist obligatoire', piloteAction: 'Responsable Handling', dateOuverture: '2026-02-18', dateCloture: '2026-06-30', suiviAction: 'En cours - 30% réalisé', statut: 'En cours', photo: '' },
  { id: '22', numero: 'DGR-2026-022', danger: 'Obstacle temporaire dans OLS (grue chantier)', categorie: 'Pistes et Taxiways', impact: 4, impactNiveau: 'Dangereux', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 8, criticite: 'Moyen', planAction: 'Autorisation préalable travaux, NOTAM systématique, surveillance', piloteAction: 'Chef de Service Infrastructure', dateOuverture: '2026-03-10', dateCloture: '2026-09-30', suiviAction: 'Planifié', statut: 'Ouvert', photo: '' },
  { id: '23', numero: 'DGR-2026-023', danger: 'Stress élevé personnel exploitation', categorie: 'Facteurs Humains', impact: 3, impactNiveau: 'Majeur', probabilite: 3, probabiliteNiveau: 'Éloigné', indiceRisque: 9, criticite: 'Moyen', planAction: 'Programme bien-être, cellules écoute, rotation postes', piloteAction: 'Responsable RH', dateOuverture: '2026-02-25', dateCloture: '2026-07-31', suiviAction: 'En cours - 25% réalisé', statut: 'En cours', photo: '' },
  { id: '24', numero: 'DGR-2026-024', danger: 'Panne système bagages (retards passagers)', categorie: 'Opérations au Sol', impact: 2, impactNiveau: 'Mineur', probabilite: 4, probabiliteNiveau: 'Probable', indiceRisque: 8, criticite: 'Moyen', planAction: 'Maintenance préventive, pièces rechange, procédures manuelles backup', piloteAction: 'Responsable Système Bagages', dateOuverture: '2026-01-15', dateCloture: '2026-04-30', suiviAction: 'En cours - 60% réalisé', statut: 'En cours', photo: '' },
  { id: '25', numero: 'DGR-2026-025', danger: 'Interférence électromagnétique équipements nav', categorie: 'Navigation', impact: 3, impactNiveau: 'Majeur', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 6, criticite: 'Moyen', planAction: 'Zone protection fréquences, détection sources interférence', piloteAction: 'Responsable Navigation', dateOuverture: '2026-03-15', dateCloture: '2026-06-30', suiviAction: 'Planifié', statut: 'Ouvert', photo: '' },
  
  // === CRITICITÉ FAIBLE (1-4) ===
  { id: '26', numero: 'DGR-2026-026', danger: 'Éclairage taxiway partiellement défectueux', categorie: 'Pistes et Taxiways', impact: 2, impactNiveau: 'Mineur', probabilite: 3, probabiliteNiveau: 'Éloigné', indiceRisque: 6, criticite: 'Faible', planAction: 'Inspections nocturnes hebdo, remplacement ampoules sous 24h', piloteAction: 'Chef de Service Maintenance', dateOuverture: '2026-01-28', dateCloture: '2026-03-15', suiviAction: 'Terminé', statut: 'Fermé', photo: '' },
  { id: '27', numero: 'DGR-2026-027', danger: 'Documentation procédures obsolète', categorie: 'Documentation', impact: 2, impactNiveau: 'Mineur', probabilite: 3, probabiliteNiveau: 'Éloigné', indiceRisque: 6, criticite: 'Faible', planAction: 'Revue documentaire annuelle, versioning électronique', piloteAction: 'Responsable Qualité SGS', dateOuverture: '2026-02-08', dateCloture: '2026-04-30', suiviAction: 'En cours - 50% réalisé', statut: 'En cours', photo: '' },
  { id: '28', numero: 'DGR-2026-028', danger: 'Signalisation verticale endommagée (panneaux)', categorie: 'Pistes et Taxiways', impact: 2, impactNiveau: 'Mineur', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 4, criticite: 'Faible', planAction: 'Inspections visuelles mensuelles, remplacement immédiat', piloteAction: 'Chef de Service Pistes', dateOuverture: '2026-01-20', dateCloture: '2026-02-28', suiviAction: 'Terminé', statut: 'Fermé', photo: '' },
  { id: '29', numero: 'DGR-2026-029', danger: 'Retard mise à jour ATIS', categorie: 'Contrôle Aérien', impact: 2, impactNiveau: 'Mineur', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 4, criticite: 'Faible', planAction: 'Vérification horaire automatique, procédure mise à jour', piloteAction: 'Superviseur ATC', dateOuverture: '2026-02-14', dateCloture: '2026-03-31', suiviAction: 'Terminé', statut: 'Fermé', photo: '' },
  { id: '30', numero: 'DGR-2026-030', danger: 'Usure équipements de manutention', categorie: 'Opérations au Sol', impact: 2, impactNiveau: 'Mineur', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 4, criticite: 'Faible', planAction: 'Maintenance préventive, remplacement programmé', piloteAction: 'Responsable Matériel', dateOuverture: '2026-01-10', dateCloture: '2026-12-31', suiviAction: 'En cours - 20% réalisé', statut: 'En cours', photo: '' },
  
  // === DANGERS SUPPLÉMENTAIRES (31-50) ===
  { id: '31', numero: 'DGR-2026-031', danger: 'Déversement carburant sur aire de trafic', categorie: 'Environnement', impact: 3, impactNiveau: 'Majeur', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 6, criticite: 'Faible', planAction: 'Kits absorption disponibles, formation personnel, procédures nettoyage', piloteAction: 'Responsable Environnement', dateOuverture: '2026-02-20', dateCloture: '2026-05-31', suiviAction: 'En cours - 40% réalisé', statut: 'En cours', photo: '' },
  { id: '32', numero: 'DGR-2026-032', danger: 'Erreur identification aéronef au parking', categorie: 'Opérations au Sol', impact: 2, impactNiveau: 'Mineur', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 4, criticite: 'Faible', planAction: 'Double vérification immatriculation, système guidage docking', piloteAction: 'Responsable Handling', dateOuverture: '2026-03-01', dateCloture: '2026-04-30', suiviAction: 'Planifié', statut: 'Ouvert', photo: '' },
  { id: '33', numero: 'DGR-2026-033', danger: 'Foudre frappant infrastructure aéroport', categorie: 'Environnement', impact: 3, impactNiveau: 'Majeur', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 6, criticite: 'Faible', planAction: 'Paratonnerres installés, mise à la terre vérifiée annuellement', piloteAction: 'Chef de Service Maintenance', dateOuverture: '2026-01-05', dateCloture: '2026-03-31', suiviAction: 'Terminé', statut: 'Fermé', photo: '' },
  { id: '34', numero: 'DGR-2026-034', danger: 'Perte données système informatique', categorie: 'Systèmes', impact: 3, impactNiveau: 'Majeur', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 6, criticite: 'Faible', planAction: 'Backup quotidien, système redondant, protection antivirus', piloteAction: 'DSI', dateOuverture: '2026-02-10', dateCloture: '2026-06-30', suiviAction: 'En cours - 55% réalisé', statut: 'En cours', photo: '' },
  { id: '35', numero: 'DGR-2026-035', danger: 'Non-conformité équipement de pesée aéronef', categorie: 'Opérations au Sol', impact: 3, impactNiveau: 'Majeur', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 6, criticite: 'Faible', planAction: 'Calibration annuelle certifiée, contrôles intermédiaires', piloteAction: 'Responsable Qualité', dateOuverture: '2026-01-15', dateCloture: '2026-12-31', suiviAction: 'En cours - 30% réalisé', statut: 'En cours', photo: '' },
  { id: '36', numero: 'DGR-2026-036', danger: 'Accès pompiers obstrué temporairement', categorie: 'Sécurité Incendie', impact: 3, impactNiveau: 'Majeur', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 6, criticite: 'Faible', planAction: 'Signalisation zones interdites, patrouilles surveillance', piloteAction: 'Chef SSLIA', dateOuverture: '2026-02-28', dateCloture: '2026-04-30', suiviAction: 'En cours - 45% réalisé', statut: 'En cours', photo: '' },
  { id: '37', numero: 'DGR-2026-037', danger: 'Langue non standardisée communications radio', categorie: 'Facteurs Humains', impact: 3, impactNiveau: 'Majeur', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 6, criticite: 'Faible', planAction: 'Formation anglais OACI obligatoire, tests de proficiency', piloteAction: 'Chef de Service Contrôle Aérien', dateOuverture: '2026-01-20', dateCloture: '2026-06-30', suiviAction: 'En cours - 60% réalisé', statut: 'En cours', photo: '' },
  { id: '38', numero: 'DGR-2026-038', danger: 'Turnover élevé personnel qualifié', categorie: 'Facteurs Humains', impact: 2, impactNiveau: 'Mineur', probabilite: 3, probabiliteNiveau: 'Éloigné', indiceRisque: 6, criticite: 'Faible', planAction: 'Politique rétention, formation continue, avantages sociaux', piloteAction: 'Directeur RH', dateOuverture: '2026-03-05', dateCloture: '2026-12-31', suiviAction: 'Planifié', statut: 'Ouvert', photo: '' },
  { id: '39', numero: 'DGR-2026-039', danger: 'Inondation installations souterraines', categorie: 'Environnement', impact: 3, impactNiveau: 'Majeur', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 6, criticite: 'Faible', planAction: 'Pompes de relevage, systèmes alerte crue', piloteAction: 'Chef de Service Infrastructure', dateOuverture: '2026-02-15', dateCloture: '2026-05-31', suiviAction: 'En cours - 35% réalisé', statut: 'En cours', photo: '' },
  { id: '40', numero: 'DGR-2026-040', danger: 'Cyberattaque système réservation', categorie: 'Systèmes', impact: 2, impactNiveau: 'Mineur', probabilite: 3, probabiliteNiveau: 'Éloigné', indiceRisque: 6, criticite: 'Faible', planAction: 'Firewall, tests pénétration, formation sensibilisation', piloteAction: 'DSI', dateOuverture: '2026-01-25', dateCloture: '2026-08-31', suiviAction: 'En cours - 50% réalisé', statut: 'En cours', photo: '' },
  { id: '41', numero: 'DGR-2026-041', danger: 'Mauvais arrimage soute aéronef', categorie: 'Opérations au Sol', impact: 3, impactNiveau: 'Majeur', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 6, criticite: 'Faible', planAction: 'Formation handlers, checklist arrimage, audits', piloteAction: 'Responsable Handling', dateOuverture: '2026-02-22', dateCloture: '2026-05-31', suiviAction: 'En cours - 40% réalisé', statut: 'En cours', photo: '' },
  { id: '42', numero: 'DGR-2026-042', danger: 'Brouillard dense non prévu', categorie: 'Environnement', impact: 3, impactNiveau: 'Majeur', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 6, criticite: 'Faible', planAction: 'Procédures LVP, formation équipages, systèmes RVR', piloteAction: 'Chef de Service Opérations', dateOuverture: '2026-01-30', dateCloture: '2026-04-30', suiviAction: 'En cours - 65% réalisé', statut: 'En cours', photo: '' },
  { id: '43', numero: 'DGR-2026-043', danger: 'Contrôle d\'accès badge défaillant', categorie: 'Sûreté', impact: 2, impactNiveau: 'Mineur', probabilite: 2, probabiliteNiveau: 'Extrêmement éloigné', indiceRisque: 4, criticite: 'Faible', planAction: 'Maintenance préventive lecteurs, badges backup', piloteAction: 'Chef de Service Sûreté', dateOuverture: '2026-03-08', dateCloture: '2026-04-30', suiviAction: 'Planifié', statut: 'Ouvert', photo: '' },
  { id: '44', numero: 'DGR-2026-044', danger: 'Erreur paramétrage QNH altimètre', categorie: 'Contrôle Aérien', impact: 3, impactNiveau: 'Majeur', probabilite: 1, probabiliteNiveau: 'Extrêmement improbable', indiceRisque: 3, criticite: 'Faible', planAction: 'Double vérification, transmission automatique ATIS', piloteAction: 'Superviseur ATC', dateOuverture: '2026-02-05', dateCloture: '2026-03-31', suiviAction: 'Terminé', statut: 'Fermé', photo: '' },
  { id: '45', numero: 'DGR-2026-045', danger: 'Objet suspect dans terminal', categorie: 'Sûreté', impact: 3, impactNiveau: 'Majeur', probabilite: 1, probabiliteNiveau: 'Extrêmement improbable', indiceRisque: 3, criticite: 'Faible', planAction: 'Procédures alerte, formation agents, coordination police', piloteAction: 'Chef de Service Sûreté', dateOuverture: '2026-01-12', dateCloture: '2026-03-31', suiviAction: 'Terminé', statut: 'Fermé', photo: '' },
  { id: '46', numero: 'DGR-2026-046', danger: 'Panne générateur de secours', categorie: 'Systèmes', impact: 3, impactNiveau: 'Majeur', probabilite: 1, probabiliteNiveau: 'Extrêmement improbable', indiceRisque: 3, criticite: 'Faible', planAction: 'Tests hebdomadaires, maintenance préventive, contrat service', piloteAction: 'Chef de Service Maintenance', dateOuverture: '2026-02-18', dateCloture: '2026-06-30', suiviAction: 'En cours - 45% réalisé', statut: 'En cours', photo: '' },
  { id: '47', numero: 'DGR-2026-047', danger: 'Non-respect temps de réponse SSLIA', categorie: 'Sécurité Incendie', impact: 3, impactNiveau: 'Majeur', probabilite: 1, probabiliteNiveau: 'Extrêmement improbable', indiceRisque: 3, criticite: 'Faible', planAction: 'Exercices chronométrés, optimisation trajets, véhicules dédiés', piloteAction: 'Chef SSLIA', dateOuverture: '2026-01-08', dateCloture: '2026-04-30', suiviAction: 'En cours - 70% réalisé', statut: 'En cours', photo: '' },
  { id: '48', numero: 'DGR-2026-048', danger: 'Acte de malveillance interne', categorie: 'Sûreté', impact: 4, impactNiveau: 'Dangereux', probabilite: 1, probabiliteNiveau: 'Extrêmement improbable', indiceRisque: 4, criticite: 'Faible', planAction: 'Contrôles antécédents, surveillance accès, programme vigilance', piloteAction: 'Chef de Service Sûreté', dateOuverture: '2026-03-12', dateCloture: '2026-09-30', suiviAction: 'Planifié', statut: 'Ouvert', photo: '' },
  { id: '49', numero: 'DGR-2026-049', danger: 'RESA (Runway End Safety Area) non conforme', categorie: 'Pistes et Taxiways', impact: 4, impactNiveau: 'Dangereux', probabilite: 1, probabiliteNiveau: 'Extrêmement improbable', indiceRisque: 4, criticite: 'Faible', planAction: 'Étude conformité OACI, travaux extension si nécessaire', piloteAction: 'Chef de Service Infrastructure', dateOuverture: '2026-02-25', dateCloture: '2026-12-31', suiviAction: 'En cours - 25% réalisé', statut: 'En cours', photo: '' },
  { id: '50', numero: 'DGR-2026-050', danger: 'Formation initiale insuffisante nouveaux agents', categorie: 'Facteurs Humains', impact: 3, impactNiveau: 'Majeur', probabilite: 1, probabiliteNiveau: 'Extrêmement improbable', indiceRisque: 3, criticite: 'Faible', planAction: 'Programme formation standardisé, tutorat, évaluation certificative', piloteAction: 'Responsable Formation', dateOuverture: '2026-01-18', dateCloture: '2026-06-30', suiviAction: 'En cours - 55% réalisé', statut: 'En cours', photo: '' },
];

// Catégories pour le regroupement
const categories = [
  'Pistes et Taxiways',
  'Opérations au Sol',
  'Contrôle Aérien',
  'Navigation',
  'Sécurité Incendie',
  'Facteurs Humains',
  'Environnement',
  'Sûreté',
  'Systèmes',
  'Documentation'
];

const criticites = ['Inacceptable', 'Élevé', 'Moyen', 'Faible'];

// Fonction pour obtenir la couleur selon la criticité
const getCriticiteColor = (criticite: string): string => {
  switch (criticite) {
    case 'Inacceptable': return 'bg-red-600';
    case 'Élevé': return 'bg-orange-500';
    case 'Moyen': return 'bg-yellow-500';
    case 'Faible': return 'bg-green-500';
    default: return 'bg-gray-500';
  }
};

const getStatutColor = (statut: string): string => {
  switch (statut) {
    case 'Ouvert': return 'bg-blue-500';
    case 'En cours': return 'bg-orange-500';
    case 'Fermé': return 'bg-green-500';
    default: return 'bg-gray-500';
  }
};

// Composant principal
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [activeSection, setActiveSection] = useState('dashboard');
  const [dangers, setDangers] = useState<DangerAerodrome[]>(dangersInitiaux);
  const [showAddModal, setShowAddModal] = useState(false);
  const [filterCriticite, setFilterCriticite] = useState<string>('Tous');
  const [filterCategorie, setFilterCategorie] = useState<string>('Toutes');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  
  // Actions Prioritaires
  const [actions, setActions] = useState([
    { id: '1', titre: 'Inspection FOD renforcée', description: 'Mettre en place 4 inspections quotidiennes', responsable: 'Chef Pistes', echeance: '2026-04-30', priorite: 'Critique', statut: 'En cours' },
    { id: '2', titre: 'Formation handling sécurité', description: 'Former tous les agents handling aux procédures SGS', responsable: 'Resp. Formation', echeance: '2026-05-31', priorite: 'Haute', statut: 'En cours' },
    { id: '4', titre: 'Audit équipements SSLIA', description: 'Vérifier la conformité des équipements incendie', responsable: 'Chef SSLIA', echeance: '2026-03-31', priorite: 'Haute', statut: 'Fermé' },
    { id: '5', titre: 'Mise à jour procédures SGS', description: 'Réviser toutes les procédures niveau 2', responsable: 'Resp. Qualité', echeance: '2026-07-31', priorite: 'Moyenne', statut: 'En cours' },
  ]);
  const [showActionModal, setShowActionModal] = useState(false);
  const [nouvelleAction, setNouvelleAction] = useState({ titre: '', description: '', responsable: '', echeance: '', priorite: 'Haute' });
  
  // Audits Internes
  const [audits, setAudits] = useState<Audit[]>([]);
  const [showAuditModal, setShowAuditModal] = useState(false);
  const [nouvelAudit, setNouvelAudit] = useState({ titre: '', date: '', auditeur: '', conformite: 0, observations: 0, statut: 'Ouvert' });
  
  const handleAddAudit = () => {
    if (nouvelAudit.titre && nouvelAudit.auditeur) {
      const audit: Audit = {
        id: String(Date.now()),
        titre: nouvelAudit.titre,
        date: nouvelAudit.date,
        auditeur: nouvelAudit.auditeur,
        statut: nouvelAudit.statut as 'Ouvert' | 'En cours' | 'Fermé',
        conformite: parseInt(String(nouvelAudit.conformite)),
        observations: parseInt(String(nouvelAudit.observations))
      };
      setAudits([...audits, audit]);
      setShowAuditModal(false);
      setNouvelAudit({ titre: '', date: '', auditeur: '', conformite: 0, observations: 0, statut: 'Ouvert' });
    }
  };
  
  const handleDeleteAudit = (id: string) => {
    setAudits(audits.filter((a: Audit) => a.id !== id));
  };
  
  // Formations et Sensibilisation
  const [formations, setFormations] = useState<Formation[]>([
    { id: '1', titre: 'Formation SGS Initiale', date: '2026-01-20', formateur: 'Resp. Formation', participants: 15, statut: 'Fermé', type: 'Initiale' },
    { id: '2', titre: 'Sensibilisation FOD', date: '2026-02-15', formateur: 'Chef Pistes', participants: 12, statut: 'Fermé', type: 'Sensibilisation' },
    { id: '3', titre: 'Formation Gestion de Crise', date: '2026-03-10', formateur: 'Chef SSLIA', participants: 14, statut: 'Fermé', type: 'Avancée' },
  ]);
  const [showFormationModal, setShowFormationModal] = useState(false);
  const [nouvelleFormation, setNouvelleFormation] = useState({ titre: '', date: '', formateur: '', participants: 0, type: 'Initiale', statut: 'Ouvert' });
  
  const handleAddFormation = () => {
    if (nouvelleFormation.titre && nouvelleFormation.formateur) {
      const formation: Formation = {
        id: String(Date.now()),
        titre: nouvelleFormation.titre,
        date: nouvelleFormation.date,
        formateur: nouvelleFormation.formateur,
        participants: parseInt(String(nouvelleFormation.participants)),
        type: nouvelleFormation.type,
        statut: nouvelleFormation.statut as 'Ouvert' | 'En cours' | 'Fermé'
      };
      setFormations([...formations, formation]);
      setShowFormationModal(false);
      setNouvelleFormation({ titre: '', date: '', formateur: '', participants: 0, type: 'Initiale', statut: 'Ouvert' });
    }
  };
  
  const handleDeleteFormation = (id: string) => {
    setFormations(formations.filter((f: Formation) => f.id !== id));
  };
  
  // Formulaire d'ajout
  const [nouveauDanger, setNouveauDanger] = useState<Partial<DangerAerodrome>>({
    danger: '',
    categorie: 'Pistes et Taxiways',
    impact: 3,
    impactNiveau: 'Majeur',
    probabilite: 3,
    probabiliteNiveau: 'Éloigné',
    planAction: '',
    piloteAction: '',
    dateOuverture: new Date().toISOString().split('T')[0],
    dateCloture: '',
    suiviAction: '',
    statut: 'Ouvert',
    photo: ''
  });

  // Gestion de la photo
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNouveauDanger({ ...nouveauDanger, photo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setNouveauDanger({ ...nouveauDanger, photo: '' });
  };

  // Gestion des actions
  const handleAddAction = () => {
    if (nouvelleAction.titre && nouvelleAction.responsable) {
      const action = {
        id: String(Date.now()),
        titre: nouvelleAction.titre,
        description: nouvelleAction.description,
        responsable: nouvelleAction.responsable,
        echeance: nouvelleAction.echeance,
        priorite: nouvelleAction.priorite,
        statut: 'Ouvert' as 'Ouvert' | 'En cours' | 'Fermé'
      };
      setActions([...actions, action]);
      setShowActionModal(false);
      setNouvelleAction({ titre: '', description: '', responsable: '', echeance: '', priorite: 'Haute' });
    }
  };

  const handleDeleteAction = (id: string) => {
    setActions(actions.filter(a => a.id !== id));
  };

  const handleUpdateActionStatut = (id: string, nouveauStatut: 'Ouvert' | 'En cours' | 'Fermé') => {
    setActions(actions.map(a => a.id === id ? { ...a, statut: nouveauStatut } : a));
  };

  // Impact levels
  const impactLevels = [
    { score: 1, niveau: 'Pas d\'impact' },
    { score: 2, niveau: 'Mineur' },
    { score: 3, niveau: 'Majeur' },
    { score: 4, niveau: 'Dangereux' },
    { score: 5, niveau: 'Catastrophique' }
  ];

  // Probabilité levels
  const probabiliteLevels = [
    { score: 1, niveau: 'Extrêmement improbable', quantitative: '< 10⁻⁷', qualitative: '1 fois / 10 millions d\'heures' },
    { score: 2, niveau: 'Extrêmement éloigné', quantitative: '10⁻⁷ à 10⁻⁵', qualitative: '1 fois / million d\'heures' },
    { score: 3, niveau: 'Éloigné', quantitative: '10⁻⁵ à 10⁻³', qualitative: '1 fois / 100 000 heures' },
    { score: 4, niveau: 'Probable', quantitative: '10⁻³ à 10⁻¹', qualitative: '1 fois / 1000 heures' },
    { score: 5, niveau: 'Fréquent', quantitative: '> 10⁻¹', qualitative: 'Plus de 1 fois / 10 heures' }
  ];

  // Calculer la criticité
  const calculerCriticite = (indiceRisque: number): string => {
    if (indiceRisque >= 17) return 'Inacceptable';
    if (indiceRisque >= 10) return 'Élevé';
    if (indiceRisque >= 5) return 'Moyen';
    return 'Faible';
  };

  // Gérer l'ajout d'un nouveau danger
  const handleAddDanger = () => {
    const indiceRisque = (nouveauDanger.impact || 3) * (nouveauDanger.probabilite || 3);
    const criticite = calculerCriticite(indiceRisque);
    const numero = `DGR-2026-${String(dangers.length + 1).padStart(3, '0')}`;
    
    const danger: DangerAerodrome = {
      id: String(Date.now()),
      numero,
      danger: nouveauDanger.danger || '',
      categorie: nouveauDanger.categorie || 'Pistes et Taxiways',
      impact: nouveauDanger.impact || 3,
      impactNiveau: impactLevels.find(l => l.score === nouveauDanger.impact)?.niveau || 'Majeur',
      probabilite: nouveauDanger.probabilite || 3,
      probabiliteNiveau: probabiliteLevels.find(l => l.score === nouveauDanger.probabilite)?.niveau || 'Éloigné',
      indiceRisque,
      criticite,
      planAction: nouveauDanger.planAction || '',
      piloteAction: nouveauDanger.piloteAction || '',
      dateOuverture: nouveauDanger.dateOuverture || new Date().toISOString().split('T')[0],
      dateCloture: nouveauDanger.dateCloture || '',
      suiviAction: nouveauDanger.suiviAction || '',
      statut: (nouveauDanger.statut as 'Ouvert' | 'En cours' | 'Fermé') || 'Ouvert',
      photo: nouveauDanger.photo || ''
    };
    
    setDangers([...dangers, danger]);
    setShowAddModal(false);
    setNouveauDanger({
      danger: '',
      categorie: 'Pistes et Taxiways',
      impact: 3,
      impactNiveau: 'Majeur',
      probabilite: 3,
      probabiliteNiveau: 'Éloigné',
      planAction: '',
      piloteAction: '',
      dateOuverture: new Date().toISOString().split('T')[0],
      dateCloture: '',
      suiviAction: '',
      statut: 'Ouvert',
      photo: ''
    });
  };

  // Mettre à jour un danger
  const handleUpdateDanger = (id: string, updates: Partial<DangerAerodrome>) => {
    setDangers(dangers.map(d => {
      if (d.id === id) {
        const updated = { ...d, ...updates };
        if (updates.impact !== undefined || updates.probabilite !== undefined) {
          const impact = updates.impact !== undefined ? updates.impact : d.impact;
          const probabilite = updates.probabilite !== undefined ? updates.probabilite : d.probabilite;
          updated.indiceRisque = impact * probabilite;
          updated.criticite = calculerCriticite(updated.indiceRisque);
        }
        return updated;
      }
      return d;
    }));
  };

  // Supprimer un danger
  const handleDeleteDanger = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce danger ?')) {
      setDangers(dangers.filter(d => d.id !== id));
    }
  };

  // Filtrer les dangers
  const filteredDangers = dangers.filter(d => {
    const matchCriticite = filterCriticite === 'Tous' || d.criticite === filterCriticite;
    const matchCategorie = filterCategorie === 'Toutes' || d.categorie === filterCategorie;
    const matchSearch = d.danger.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        d.numero.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCriticite && matchCategorie && matchSearch;
  });

  // Grouper les dangers par catégorie et criticité
  const groupedDangers = (() => {
    const groups: { [key: string]: { [key: string]: DangerAerodrome[] } } = {};
    
    categories.forEach(cat => {
      groups[cat] = {};
      criticites.forEach(crit => {
        groups[cat][crit] = filteredDangers.filter(d => d.categorie === cat && d.criticite === crit);
      });
    });
    
    return groups;
  })();

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login === 'ALPHAOSCAR' && password === '34083408') {
      setIsAuthenticated(true);
    } else {
      alert('Identifiants incorrects');
    }
  };

  // Stats
  const stats = {
    total: dangers.length,
    inacceptable: dangers.filter(d => d.criticite === 'Inacceptable').length,
    eleve: dangers.filter(d => d.criticite === 'Élevé').length,
    moyen: dangers.filter(d => d.criticite === 'Moyen').length,
    faible: dangers.filter(d => d.criticite === 'Faible').length,
    ouverts: dangers.filter(d => d.statut === 'Ouvert').length,
    enCours: dangers.filter(d => d.statut === 'En cours').length,
    fermes: dangers.filter(d => d.statut === 'Fermé').length,
    // Actions metrics
    actionsTotal: actions.length,
    actionsFermes: actions.filter(a => a.statut === 'Fermé').length,
    tauxClotureActions: actions.length > 0 ? Math.round((actions.filter(a => a.statut === 'Fermé').length / actions.length) * 100) : 0,
    // Audits metrics
    auditsTotal: audits.length,
    auditsFermes: audits.filter((a: Audit) => a.statut === 'Fermé').length,
    tauxConformite: audits.filter((a: Audit) => a.statut === 'Fermé').length > 0 ? Math.round(audits.filter((a: Audit) => a.statut === 'Fermé').reduce((acc, a) => acc + a.conformite, 0) / audits.filter((a: Audit) => a.statut === 'Fermé').length) : 0,
    // Formations metrics
    formationsTotal: formations.length,
    formationsFermes: formations.filter((f: Formation) => f.statut === 'Fermé').length,
    totalParticipants: formations.filter((f: Formation) => f.statut === 'Fermé').reduce((acc, f) => acc + f.participants, 0)
  };

  // Page de login
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#003366] via-[#1A1A1A] to-[#FF6B00] flex items-center justify-center p-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 w-full max-w-md border border-white/20 shadow-2xl">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">✈️</div>
            <h1 className="text-3xl font-bold text-white mb-2">SGS Aéroport</h1>
            <p className="text-orange-400 text-lg">Marrakech Ménara 2026</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-white mb-2 font-medium">Identifiant</label>
              <input
                type="text"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Entrez votre identifiant"
                required
              />
            </div>
            
            <div>
              <label className="block text-white mb-2 font-medium">Mot de passe</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Entrez votre mot de passe"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg"
            >
              Se connecter
            </button>
          </form>
          
          <div className="mt-6 text-center text-white/60 text-sm">
            <p>© 2026 Aéroport Marrakech Ménara</p>
            <p className="mt-1">Système de Gestion de la Sécurité</p>
          </div>
        </div>
      </div>
    );
  }

  // Application principale
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#003366] via-[#1A1A1A] to-[#FF6B00]">
      {/* Header */}
      <header className="bg-black/40 backdrop-blur-lg border-b border-white/10 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-4xl">✈️</span>
              <div>
                <h1 className="text-2xl font-bold text-white">SGS Aéroport</h1>
                <p className="text-orange-400 text-sm">Marrakech Ménara 2026</p>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-1">
              {[
                { id: 'dashboard', label: 'Tableau de Bord', icon: '📊' },
                { id: 'registre', label: 'Registre des Dangers', icon: '⚠️' },
                { id: 'evaluation', label: 'Évaluation des Risques', icon: '📈' },
                { id: 'actions', label: 'Actions', icon: '✅' },
                { id: 'audits', label: 'Audits Internes', icon: '🔍' },
                { id: 'formations', label: 'Formations', icon: '🎓' },
                { id: 'comite', label: 'Instance', icon: '👥' },
                { id: 'documentation', label: 'Documentation', icon: '📁' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2 ${
                    activeSection === item.id
                      ? 'bg-orange-500 text-white'
                      : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span className="hidden lg:inline">{item.label}</span>
                </button>
              ))}
            </nav>
            
            <button
              onClick={() => setIsAuthenticated(false)}
              className="bg-red-500/80 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all duration-300"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      {/* Navigation mobile */}
      <div className="md:hidden bg-black/40 backdrop-blur-lg border-b border-white/10 overflow-x-auto">
        <div className="container mx-auto px-4 py-2 flex space-x-2">
          {[
            { id: 'dashboard', label: 'Tableau de Bord', icon: '📊' },
            { id: 'registre', label: 'Dangers', icon: '⚠️' },
            { id: 'evaluation', label: 'Risques', icon: '📈' },
            { id: 'actions', label: 'Actions', icon: '✅' },
            { id: 'audits', label: 'Audits', icon: '🔍' },
            { id: 'formations', label: 'Formations', icon: '🎓' },
            { id: 'comite', label: 'Instance', icon: '👥' },
            { id: 'documentation', label: 'Docs', icon: '📁' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`px-3 py-2 rounded-lg transition-all duration-300 flex items-center space-x-1 whitespace-nowrap ${
                activeSection === item.id
                  ? 'bg-orange-500 text-white'
                  : 'text-white/80 hover:bg-white/10'
              }`}
            >
              <span>{item.icon}</span>
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Contenu principal */}
      <main className="container mx-auto px-4 py-8">
        
        {/* Tableau de Bord */}
        {activeSection === 'dashboard' && (
          <div className="space-y-8">
            {/* En-tête */}
            <div className="bg-gradient-to-r from-orange-500/20 via-blue-500/20 to-orange-500/20 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-4xl font-bold text-white mb-2">🎯 Tableau de Bord SGS</h2>
                  <p className="text-orange-300 text-lg">Aéroport Marrakech Ménara - GMXX</p>
                  <p className="text-white/60 text-sm mt-2">Année de référence : 2026 | Mise à jour en temps réel</p>
                </div>
                <div className="text-right">
                  <div className="text-6xl mb-2">✈️</div>
                  <p className="text-white/80 text-sm">Conforme OACI Annexe 19</p>
                  <p className="text-white/60 text-xs">Aéroport Marrakech Ménara</p>
                </div>
              </div>
            </div>
            
            {/* KPI Principaux - Ligne 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Total Dangers */}
              <div className="bg-gradient-to-br from-blue-600/30 to-blue-700/20 backdrop-blur-lg rounded-2xl p-6 border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-blue-200 text-sm font-medium mb-1">Total Dangers Identifiés</p>
                    <p className="text-5xl font-bold text-white">{stats.total}</p>
                  </div>
                  <div className="w-16 h-16 bg-blue-500/30 rounded-2xl flex items-center justify-center">
                    <span className="text-4xl">⚠️</span>
                  </div>
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-blue-300">📊</span>
                  <span className="text-blue-200 ml-2">10 catégories opérationnelles</span>
                </div>
              </div>

              {/* Risques Inacceptables */}
              <div className="bg-gradient-to-br from-red-600/30 to-red-700/20 backdrop-blur-lg rounded-2xl p-6 border border-red-500/30 hover:border-red-400/50 transition-all duration-300 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-red-200 text-sm font-medium mb-1">Risques Inacceptables</p>
                    <p className="text-5xl font-bold text-red-400">{stats.inacceptable}</p>
                  </div>
                  <div className="w-16 h-16 bg-red-500/30 rounded-2xl flex items-center justify-center animate-pulse">
                    <span className="text-4xl">🔴</span>
                  </div>
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-red-300">🚨</span>
                  <span className="text-red-200 ml-2">Action immédiate requise</span>
                </div>
              </div>

              {/* Risques Élevés */}
              <div className="bg-gradient-to-br from-orange-600/30 to-orange-700/20 backdrop-blur-lg rounded-2xl p-6 border border-orange-500/30 hover:border-orange-400/50 transition-all duration-300 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-orange-200 text-sm font-medium mb-1">Risques Élevés</p>
                    <p className="text-5xl font-bold text-orange-400">{stats.eleve}</p>
                  </div>
                  <div className="w-16 h-16 bg-orange-500/30 rounded-2xl flex items-center justify-center">
                    <span className="text-4xl">🟠</span>
                  </div>
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-orange-300">⚡</span>
                  <span className="text-orange-200 ml-2">Action corrective nécessaire</span>
                </div>
              </div>

              {/* Taux de Clôture */}
              <div className="bg-gradient-to-br from-green-600/30 to-green-700/20 backdrop-blur-lg rounded-2xl p-6 border border-green-500/30 hover:border-green-400/50 transition-all duration-300 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-green-200 text-sm font-medium mb-1">Taux de Clôture</p>
                    <p className="text-5xl font-bold text-green-400">{Math.round((stats.fermes / stats.total) * 100)}%</p>
                  </div>
                  <div className="w-16 h-16 bg-green-500/30 rounded-2xl flex items-center justify-center">
                    <span className="text-4xl">✅</span>
                  </div>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2 mt-3">
                  <div className="bg-gradient-to-r from-green-500 to-green-400 h-2 rounded-full transition-all duration-500" style={{ width: `${(stats.fermes / stats.total) * 100}%` }}></div>
                </div>
              </div>
            </div>

            {/* KPI Secondaires - Ligne 2 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Statut des Actions */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <span className="mr-2">📋</span>
                  Statut des Actions
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                      <span className="text-white/80">Ouverts</span>
                    </div>
                    <span className="text-2xl font-bold text-blue-400">{stats.ouverts}</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${(stats.ouverts / stats.total) * 100}%` }}></div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-orange-500 rounded-full mr-3"></div>
                      <span className="text-white/80">En Cours</span>
                    </div>
                    <span className="text-2xl font-bold text-orange-400">{stats.enCours}</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: `${(stats.enCours / stats.total) * 100}%` }}></div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-white/80">Fermés</span>
                    </div>
                    <span className="text-2xl font-bold text-green-400">{stats.fermes}</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: `${(stats.fermes / stats.total) * 100}%` }}></div>
                  </div>
                </div>
              </div>

              {/* Répartition par Criticité */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <span className="mr-2">🎯</span>
                  Répartition par Criticité
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-red-500/20 rounded-lg border border-red-500/30">
                    <span className="text-red-200">🔴 Inacceptable</span>
                    <span className="text-2xl font-bold text-red-400">{stats.inacceptable}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-orange-500/20 rounded-lg border border-orange-500/30">
                    <span className="text-orange-200">🟠 Élevé</span>
                    <span className="text-2xl font-bold text-orange-400">{stats.eleve}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-yellow-500/20 rounded-lg border border-yellow-500/30">
                    <span className="text-yellow-200">🟡 Moyen</span>
                    <span className="text-2xl font-bold text-yellow-400">{stats.moyen}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-500/20 rounded-lg border border-green-500/30">
                    <span className="text-green-200">🟢 Faible</span>
                    <span className="text-2xl font-bold text-green-400">{stats.faible}</span>
                  </div>
                </div>
              </div>

              {/* Performance SGS */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <span className="mr-2">📈</span>
                  Performance SGS 2026
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-white/70">Taux Clôture Actions</span>
                      <span className="text-green-400 font-bold">{stats.tauxClotureActions}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-3">
                      <div className="bg-gradient-to-r from-green-500 to-green-400 h-3 rounded-full" style={{ width: `${stats.tauxClotureActions}%` }}></div>
                    </div>
                    <p className="text-white/50 text-xs mt-1">{stats.actionsFermes}/{stats.actionsTotal} actions clôturées</p>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-white/70">Taux Conformité Audits</span>
                      <span className="text-blue-400 font-bold">{stats.tauxConformite}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-3">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-400 h-3 rounded-full" style={{ width: `${stats.tauxConformite}%` }}></div>
                    </div>
                    <p className="text-white/50 text-xs mt-1">{stats.auditsFermes}/{stats.auditsTotal} audits réalisés</p>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-white/70">Formations Maintenues</span>
                      <span className="text-orange-400 font-bold">{formations.length > 0 ? Math.round((stats.formationsFermes / formations.length) * 100) : 0}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-3">
                      <div className="bg-gradient-to-r from-orange-500 to-orange-400 h-3 rounded-full" style={{ width: `${formations.length > 0 ? (stats.formationsFermes / formations.length) * 100 : 0}%` }}></div>
                    </div>
                    <p className="text-white/50 text-xs mt-1">{stats.formationsFermes}/{formations.length} sessions • {stats.totalParticipants} participants</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Alertes Prioritaires */}
            <div className="bg-gradient-to-r from-red-500/20 via-orange-500/20 to-red-500/20 backdrop-blur-lg rounded-2xl p-6 border border-red-500/30">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                <span className="mr-2">🚨</span>
                Alertes Prioritaires - Actions Immédiates Requises
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {dangers.filter(d => d.criticite === 'Inacceptable').slice(0, 6).map(danger => (
                  <div key={danger.id} className="bg-red-600/20 rounded-xl p-4 border border-red-500/40 hover:border-red-400/60 transition-all">
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-red-300 font-mono text-sm">{danger.numero}</span>
                      <span className="px-2 py-1 bg-red-500 text-white text-xs rounded font-bold animate-pulse">CRITIQUE</span>
                    </div>
                    <p className="text-white font-semibold text-sm mb-2">{danger.danger}</p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-red-300">👤 {danger.piloteAction}</span>
                      <span className="text-red-200">📅 {danger.dateCloture || 'Non définie'}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Matrice de Risque 5×5 */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-2 flex items-center">
                <span className="mr-2">🎯</span>
                Matrice de Risque 5×5 - Vue Détaillée
              </h3>
              <p className="text-white/60 text-sm mb-6">Impact × Probabilité = Indice de Risque</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr>
                      <th className="text-white/70 p-3 rounded-tl-lg">IMPACT ↓ / PROBA →</th>
                      {probabiliteLevels.map((p, idx) => (
                        <th key={p.score} className={`text-white/70 p-3 text-center ${idx === 4 ? 'rounded-tr-lg' : ''}`}>
                          <div className="font-bold text-orange-300">{p.niveau}</div>
                          <div className="text-xs text-white/50 font-mono">{p.quantitative}</div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {impactLevels.slice().reverse().map((impact, rowIdx) => {
                      const row = [];
                      for (let prob = 1; prob <= 5; prob++) {
                        const indice = impact.score * prob;
                        let color = 'bg-green-500/30';
                        let label = 'Faible';
                        if (indice >= 17) { color = 'bg-red-500/50'; label = 'Inacceptable'; }
                        else if (indice >= 10) { color = 'bg-orange-500/40'; label = 'Élevé'; }
                        else if (indice >= 5) { color = 'bg-yellow-500/30'; label = 'Moyen'; }
                        
                        const count = dangers.filter(d => d.impact === impact.score && d.probabilite === prob).length;
                        
                        row.push(
                          <td key={prob} className={`p-4 border border-white/10 ${color} text-center hover:opacity-80 transition-opacity ${prob === 5 ? '' : ''}`}>
                            <div className="text-white font-bold text-2xl">{indice}</div>
                            <div className="text-white/80 text-xs font-semibold">{label}</div>
                            {count > 0 && (
                              <div className="mt-2 bg-white/20 rounded-lg px-3 py-1 inline-block">
                                <div className="text-white font-bold">{count} dangers</div>
                              </div>
                            )}
                          </td>
                        );
                      }
                      return (
                        <tr key={impact.score}>
                          <td className={`p-3 border border-white/10 text-white font-bold ${rowIdx === 4 ? 'rounded-bl-lg' : ''}`}>
                            <div className="text-lg">{impact.niveau}</div>
                            <div className="text-xs text-white/50">Score: {impact.score}</div>
                          </td>
                          {row}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              
              {/* Légende */}
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 text-center">
                  <div className="text-red-400 font-bold text-lg">17-25</div>
                  <div className="text-red-300 text-sm">Inacceptable</div>
                  <div className="text-red-200 text-xs mt-1">Action immédiate</div>
                </div>
                <div className="bg-orange-500/20 border border-orange-500/50 rounded-xl p-4 text-center">
                  <div className="text-orange-400 font-bold text-lg">10-16</div>
                  <div className="text-orange-300 text-sm">Élevé</div>
                  <div className="text-orange-200 text-xs mt-1">Action corrective</div>
                </div>
                <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-xl p-4 text-center">
                  <div className="text-yellow-400 font-bold text-lg">5-9</div>
                  <div className="text-yellow-300 text-sm">Moyen</div>
                  <div className="text-yellow-200 text-xs mt-1">Surveillance</div>
                </div>
                <div className="bg-green-500/20 border border-green-500/50 rounded-xl p-4 text-center">
                  <div className="text-green-400 font-bold text-lg">1-4</div>
                  <div className="text-green-300 text-sm">Faible</div>
                  <div className="text-green-200 text-xs mt-1">Acceptable</div>
                </div>
              </div>
            </div>

            {/* Dangers par Catégorie */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="mr-2">📁</span>
                Dangers par Catégorie Opérationnelle
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categories.map((categorie, idx) => {
                  const count = dangers.filter(d => d.categorie === categorie).length;
                  if (count === 0) return null;
                  
                  const icons = ['🛫', '🚧', '🦅', '🚗', '⛽', '🔥', '🌦️', '🔧', '👷', '📋'];
                  
                  return (
                    <div key={categorie} className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-orange-500/50 transition-all duration-300">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <span className="text-3xl mr-3">{icons[idx] || '📌'}</span>
                          <div>
                            <p className="text-white font-semibold text-sm">{categorie}</p>
                            <p className="text-white/60 text-xs">{count} dangers</p>
                          </div>
                        </div>
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold ${
                          count >= 15 ? 'bg-red-500/30' : count >= 10 ? 'bg-orange-500/30' : 'bg-blue-500/30'
                        }`}>
                          {count}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Top 10 Dangers Prioritaires */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="mr-2">🔝</span>
                Top 10 Dangers Prioritaires (Inacceptables + Élevés)
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-white/70 border-b border-white/20">
                      <th className="p-3 text-left">#</th>
                      <th className="p-3 text-left">Référence</th>
                      <th className="p-3 text-left">Danger</th>
                      <th className="p-3 text-center">Catégorie</th>
                      <th className="p-3 text-center">Indice</th>
                      <th className="p-3 text-center">Criticité</th>
                      <th className="p-3 text-left">Pilote</th>
                      <th className="p-3 text-center">Échéance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dangers
                      .filter(d => d.criticite === 'Inacceptable' || d.criticite === 'Élevé')
                      .slice(0, 10)
                      .map((danger, idx) => (
                        <tr key={danger.id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                          <td className="p-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                              idx < 3 ? 'bg-red-500 text-white' : 'bg-white/20 text-white'
                            }`}>
                              {idx + 1}
                            </div>
                          </td>
                          <td className="p-3 text-orange-400 font-mono">{danger.numero}</td>
                          <td className="p-3 text-white max-w-xs truncate">{danger.danger}</td>
                          <td className="p-3 text-center">
                            <span className="text-white/70 text-sm">{danger.categorie}</span>
                          </td>
                          <td className="p-3 text-center">
                            <span className={`font-bold text-lg ${
                              danger.indiceRisque >= 17 ? 'text-red-400' : 'text-orange-400'
                            }`}>{danger.indiceRisque}</span>
                          </td>
                          <td className="p-3 text-center">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                              danger.criticite === 'Inacceptable' ? 'bg-red-500 text-white' : 'bg-orange-500 text-white'
                            }`}>
                              {danger.criticite}
                            </span>
                          </td>
                          <td className="p-3 text-white/80 text-sm">{danger.piloteAction}</td>
                          <td className="p-3 text-center">
                            <span className="text-white/70 text-sm">{danger.dateCloture || '-'}</span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Registre des Dangers */}
        {activeSection === 'registre' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold text-white">Registre des Dangers</h2>
                <p className="text-orange-400">Classification par catégorie et criticité</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg flex items-center space-x-2"
              >
                <span className="text-xl">+</span>
                <span>Ajouter un Danger</span>
              </button>
            </div>
            
            {/* Filtres */}
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20 flex flex-wrap gap-4">
              <div className="flex-1 min-w-[200px]">
                <input
                  type="text"
                  placeholder="Rechercher un danger..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <select
                value={filterCriticite}
                onChange={(e) => setFilterCriticite(e.target.value)}
                className="px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="Tous" className="bg-[#1A1A1A]">Toutes criticités</option>
                {criticites.map(c => (
                  <option key={c} value={c} className="bg-[#1A1A1A]">{c}</option>
                ))}
              </select>
              <select
                value={filterCategorie}
                onChange={(e) => setFilterCategorie(e.target.value)}
                className="px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="Toutes" className="bg-[#1A1A1A]">Toutes catégories</option>
                {categories.map(c => (
                  <option key={c} value={c} className="bg-[#1A1A1A]">{c}</option>
                ))}
              </select>
            </div>
            
            {/* Dangers groupés par catégorie et criticité */}
            {categories.map(categorie => {
              const hasDangers = criticites.some(crit => groupedDangers[categorie][crit].length > 0);
              if (!hasDangers) return null;
              
              return (
                <div key={categorie} className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                  <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                    <span className="mr-3">📁</span>
                    {categorie}
                  </h3>
                  
                  {criticites.map(criticite => {
                    const dangersGroup = groupedDangers[categorie][criticite];
                    if (dangersGroup.length === 0) return null;
                    
                    return (
                      <div key={criticite} className="mb-6 last:mb-0">
                        <div className="flex items-center mb-3">
                          <span className={`px-3 py-1 rounded-full text-white text-sm font-semibold ${getCriticiteColor(criticite)}`}>
                            {criticite}
                          </span>
                          <span className="ml-3 text-white/70 text-sm">({dangersGroup.length} dangers)</span>
                        </div>
                        
                        <div className="overflow-x-auto">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="text-white/70 border-b border-white/20">
                                <th className="p-3 text-left">N°</th>
                                <th className="p-3 text-center">Photo</th>
                                <th className="p-3 text-left">Danger</th>
                                <th className="p-3 text-center">Impact</th>
                                <th className="p-3 text-center">Prob.</th>
                                <th className="p-3 text-center">Indice</th>
                                <th className="p-3 text-left">Plan d'Action</th>
                                <th className="p-3 text-left">Pilote</th>
                                <th className="p-3 text-center">Clôture</th>
                                <th className="p-3 text-left">Suivi</th>
                                <th className="p-3 text-center">Statut</th>
                                <th className="p-3 text-center">Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {dangersGroup.map(danger => (
                                <tr key={danger.id} className="border-b border-white/10 hover:bg-white/5">
                                  <td className="p-3 text-white font-mono">{danger.numero}</td>
                                  <td className="p-3 text-center">
                                    {danger.photo ? (
                                      <button
                                        onClick={() => setSelectedPhoto(danger.photo!)}
                                        className="w-16 h-16 rounded-lg overflow-hidden border-2 border-orange-500 hover:border-orange-300 transition-all"
                                      >
                                        <img src={danger.photo} alt="Danger" className="w-full h-full object-cover" />
                                      </button>
                                    ) : (
                                      <span className="text-white/30 text-xs">Aucune</span>
                                    )}
                                  </td>
                                  <td className="p-3 text-white max-w-xs">{danger.danger}</td>
                                  <td className="p-3 text-center">
                                    <span className="text-white font-semibold">{danger.impact}</span>
                                    <span className="text-white/50 text-xs block">{danger.impactNiveau}</span>
                                  </td>
                                  <td className="p-3 text-center">
                                    <span className="text-white font-semibold">{danger.probabilite}</span>
                                    <span className="text-white/50 text-xs block">{danger.probabiliteNiveau}</span>
                                  </td>
                                  <td className="p-3 text-center">
                                    <span className={`font-bold ${
                                      danger.indiceRisque >= 17 ? 'text-red-400' :
                                      danger.indiceRisque >= 10 ? 'text-orange-400' :
                                      danger.indiceRisque >= 5 ? 'text-yellow-400' : 'text-green-400'
                                    }`}>{danger.indiceRisque}</span>
                                  </td>
                                  <td className="p-3 text-white/80 max-w-xs truncate">{danger.planAction}</td>
                                  <td className="p-3 text-white/80">{danger.piloteAction}</td>
                                  <td className="p-3 text-center text-white/80">{danger.dateCloture || '-'}</td>
                                  <td className="p-3 text-white/80 max-w-xs truncate">{danger.suiviAction}</td>
                                  <td className="p-3 text-center">
                                    <select
                                      value={danger.statut}
                                      onChange={(e) => handleUpdateDanger(danger.id, { statut: e.target.value as 'Ouvert' | 'En cours' | 'Fermé' })}
                                      className={`px-2 py-1 rounded text-white text-xs ${getStatutColor(danger.statut)}`}
                                    >
                                      <option value="Ouvert" className="bg-[#1A1A1A]">Ouvert</option>
                                      <option value="En cours" className="bg-[#1A1A1A]">En cours</option>
                                      <option value="Fermé" className="bg-[#1A1A1A]">Fermé</option>
                                    </select>
                                  </td>
                                  <td className="p-3 text-center">
                                    <button
                                      onClick={() => handleDeleteDanger(danger.id)}
                                      className="text-red-400 hover:text-red-300 transition-colors"
                                      title="Supprimer"
                                    >
                                      🗑️
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        )}

        {/* Évaluation des Risques */}
        {activeSection === 'evaluation' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-white">Évaluation des Risques</h2>
              <p className="text-orange-400">Matrice détaillée avec critères quantitatifs et qualitatifs</p>
            </div>
            
            {/* Critères d'Impact */}
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4">📊 Critères d'IMPACT</h3>
              <div className="grid md:grid-cols-5 gap-4">
                {impactLevels.map(level => (
                  <div key={level.score} className={`p-4 rounded-lg text-center ${
                    level.score === 5 ? 'bg-red-500/30 border-red-500/50' :
                    level.score === 4 ? 'bg-orange-500/30 border-orange-500/50' :
                    level.score === 3 ? 'bg-yellow-500/30 border-yellow-500/50' :
                    level.score === 2 ? 'bg-blue-500/30 border-blue-500/50' :
                    'bg-green-500/30 border-green-500/50'
                  } border`}>
                    <div className="text-3xl font-bold text-white mb-2">{level.score}</div>
                    <div className="text-white font-semibold">{level.niveau}</div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Critères de Probabilité */}
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4">📈 Critères de PROBABILITÉ</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-white/70 border-b border-white/20">
                      <th className="p-3 text-left">Score</th>
                      <th className="p-3 text-left">Niveau</th>
                      <th className="p-3 text-left">Valeur Quantitative</th>
                      <th className="p-3 text-left">Description Qualitative</th>
                    </tr>
                  </thead>
                  <tbody>
                    {probabiliteLevels.map(level => (
                      <tr key={level.score} className="border-b border-white/10">
                        <td className="p-3 text-white font-bold text-xl">{level.score}</td>
                        <td className="p-3 text-white font-semibold">{level.niveau}</td>
                        <td className="p-3 text-orange-400 font-mono">{level.quantitative}</td>
                        <td className="p-3 text-white/80">{level.qualitative}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            
            {/* Matrice complète */}
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4">🎯 Matrice de Risque Complète</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr>
                      <th className="text-white/70 p-3">IMPACT ↓ / PROBA →</th>
                      {probabiliteLevels.map(p => (
                        <th key={p.score} className="text-white/70 p-3 text-center min-w-[120px]">
                          <div className="font-semibold">{p.niveau}</div>
                          <div className="text-xs text-orange-400">{p.quantitative}</div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {impactLevels.slice().reverse().map(impact => (
                      <tr key={impact.score}>
                        <td className="p-3 border border-white/10 text-white font-semibold">
                          {impact.score} - {impact.niveau}
                        </td>
                        {probabiliteLevels.map(prob => {
                          const indice = impact.score * prob.score;
                          let color = 'bg-green-500/30';
                          let label = 'Faible';
                          if (indice >= 17) { color = 'bg-red-500/50'; label = 'Inacceptable'; }
                          else if (indice >= 10) { color = 'bg-orange-500/40'; label = 'Élevé'; }
                          else if (indice >= 5) { color = 'bg-yellow-500/30'; label = 'Moyen'; }
                          
                          const count = dangers.filter(d => d.impact === impact.score && d.probabilite === prob.score).length;
                          
                          return (
                            <td key={prob.score} className={`p-4 border border-white/10 ${color} text-center`}>
                              <div className="text-white font-bold text-lg">{indice}</div>
                              <div className="text-white/80 text-xs">{label}</div>
                              {count > 0 && (
                                <div className="mt-2 bg-white/20 rounded px-2 py-1">
                                  <div className="text-white font-semibold">{count} dangers</div>
                                </div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            
            {/* Top risques */}
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4">🔴 Top Risques Prioritaires</h3>
              <div className="space-y-4">
                {dangers
                  .filter(d => d.criticite === 'Inacceptable' || d.criticite === 'Élevé')
                  .slice(0, 10)
                  .map((danger, idx) => (
                    <div key={danger.id} className={`p-4 rounded-lg border ${
                      danger.criticite === 'Inacceptable' 
                        ? 'bg-red-500/20 border-red-500/50' 
                        : 'bg-orange-500/20 border-orange-500/50'
                    }`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <span className="text-white font-bold">#{idx + 1}</span>
                            <span className="text-white font-mono">{danger.numero}</span>
                            <span className={`px-2 py-1 rounded text-white text-xs ${getCriticiteColor(danger.criticite)}`}>
                              {danger.criticite}
                            </span>
                          </div>
                          <div className="text-white font-semibold mb-2">{danger.danger}</div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="text-white/60">Impact:</span>
                              <span className="text-white ml-2">{danger.impact} - {danger.impactNiveau}</span>
                            </div>
                            <div>
                              <span className="text-white/60">Probabilité:</span>
                              <span className="text-white ml-2">{danger.probabilite} - {danger.probabiliteNiveau}</span>
                            </div>
                            <div>
                              <span className="text-white/60">Indice:</span>
                              <span className="text-white font-bold ml-2">{danger.indiceRisque}</span>
                            </div>
                            <div>
                              <span className="text-white/60">Pilote:</span>
                              <span className="text-white ml-2">{danger.piloteAction}</span>
                            </div>
                          </div>
                          <div className="mt-3">
                            <span className="text-white/60">Plan d'action:</span>
                            <p className="text-white/80 text-sm mt-1">{danger.planAction}</p>
                          </div>
                          <div className="mt-2 flex items-center space-x-4 text-sm">
                            <span className="text-white/60">Clôture: <span className="text-white">{danger.dateCloture || 'Non définie'}</span></span>
                            <span className={`px-2 py-1 rounded text-white text-xs ${getStatutColor(danger.statut)}`}>
                              {danger.statut}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* Documentation */}
        {activeSection === 'documentation' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-white">Documentation SGS</h2>
              <p className="text-orange-400">4 niveaux de documentation</p>
            </div>
            
            {[
              { niveau: 1, titre: 'Instructions de Travail & Listes de Vérification', icon: '📋', desc: 'Documents opérationnels quotidiens' },
              { niveau: 2, titre: 'Procédures SGS', icon: '📖', desc: 'Procédures du système de gestion' },
              { niveau: 3, titre: 'Manuel SGS', icon: '📘', desc: 'Manuel complet du système' },
              { niveau: 4, titre: 'Politique et Objectifs', icon: '🎯', desc: 'Orientation stratégique de l\'aéroport' }
            ].map(niv => (
              <div key={niv.niveau} className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-4xl">{niv.icon}</span>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Niveau {niv.niveau}</h3>
                    <p className="text-white/80">{niv.titre}</p>
                    <p className="text-white/60 text-sm">{niv.desc}</p>
                  </div>
                </div>
                
                <div className="border-t border-white/20 pt-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white/70">Documents uploadés</span>
                    <label className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg cursor-pointer transition-all">
                      📤 Upload PDF/Excel
                      <input type="file" accept=".pdf,.xlsx,.xls,.doc,.docx" className="hidden" />
                    </label>
                  </div>
                  <div className="text-white/60 text-center py-8">
                    Aucun document uploadé pour ce niveau
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Actions Prioritaires */}
        {activeSection === 'actions' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-white">Actions Prioritaires</h2>
                <p className="text-orange-400">Gestion et suivi des actions correctives</p>
              </div>
              <button
                onClick={() => setShowActionModal(true)}
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg flex items-center space-x-2"
              >
                <span className="text-xl">+</span>
                <span>Nouvelle Action</span>
              </button>
            </div>

            {/* Stats Actions */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <p className="text-white/70 text-sm mb-2">Total Actions</p>
                <p className="text-4xl font-bold text-white">{actions.length}</p>
              </div>
              <div className="bg-blue-500/20 backdrop-blur-lg rounded-2xl p-6 border border-blue-500/30">
                <p className="text-blue-200 text-sm mb-2">Ouvertes</p>
                <p className="text-4xl font-bold text-blue-400">{actions.filter(a => a.statut === 'Ouvert').length}</p>
              </div>
              <div className="bg-orange-500/20 backdrop-blur-lg rounded-2xl p-6 border border-orange-500/30">
                <p className="text-orange-200 text-sm mb-2">En Cours</p>
                <p className="text-4xl font-bold text-orange-400">{actions.filter(a => a.statut === 'En cours').length}</p>
              </div>
              <div className="bg-green-500/20 backdrop-blur-lg rounded-2xl p-6 border border-green-500/30">
                <p className="text-green-200 text-sm mb-2">Clôturées</p>
                <p className="text-4xl font-bold text-green-400">{actions.filter(a => a.statut === 'Fermé').length}</p>
              </div>
            </div>

            {/* Tableau des Actions */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6">Suivi des Actions</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-white/70 border-b border-white/20">
                      <th className="p-3 text-left">Priorité</th>
                      <th className="p-3 text-left">Action</th>
                      <th className="p-3 text-left">Description</th>
                      <th className="p-3 text-left">Responsable</th>
                      <th className="p-3 text-center">Échéance</th>
                      <th className="p-3 text-center">Statut</th>
                      <th className="p-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {actions.map(action => (
                      <tr key={action.id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                        <td className="p-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            action.priorite === 'Critique' ? 'bg-red-500 text-white' :
                            action.priorite === 'Haute' ? 'bg-orange-500 text-white' :
                            'bg-blue-500 text-white'
                          }`}>
                            {action.priorite}
                          </span>
                        </td>
                        <td className="p-3 text-white font-semibold">{action.titre}</td>
                        <td className="p-3 text-white/70 text-sm max-w-xs truncate">{action.description}</td>
                        <td className="p-3 text-white/80">{action.responsable}</td>
                        <td className="p-3 text-center text-white/70">{action.echeance}</td>
                        <td className="p-3 text-center">
                          <select
                            value={action.statut}
                            onChange={(e) => handleUpdateActionStatut(action.id, e.target.value as 'Ouvert' | 'En cours' | 'Fermé')}
                            className={`px-3 py-1 rounded-full text-xs font-bold ${
                              action.statut === 'Ouvert' ? 'bg-blue-500 text-white' :
                              action.statut === 'En cours' ? 'bg-orange-500 text-white' :
                              'bg-green-500 text-white'
                            }`}
                          >
                            <option value="Ouvert">Ouvert</option>
                            <option value="En cours">En cours</option>
                            <option value="Fermé">Fermé</option>
                          </select>
                        </td>
                        <td className="p-3 text-center">
                          <button
                            onClick={() => handleDeleteAction(action.id)}
                            className="text-red-400 hover:text-red-300 transition-colors"
                            title="Supprimer"
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Audits Internes */}
        {activeSection === 'audits' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-white">Audits Internes</h2>
                <p className="text-orange-400">Programme d'audit interne SGS</p>
              </div>
              <button
                onClick={() => setShowAuditModal(true)}
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg flex items-center space-x-2"
              >
                <span className="text-xl">+</span>
                <span>Nouvel Audit</span>
              </button>
            </div>

            {/* Stats Audits */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <p className="text-white/70 text-sm mb-2">Total Audits</p>
                <p className="text-4xl font-bold text-white">{audits.length}</p>
              </div>
              <div className="bg-green-500/20 backdrop-blur-lg rounded-2xl p-6 border border-green-500/30">
                <p className="text-green-200 text-sm mb-2">Réalisés</p>
                <p className="text-4xl font-bold text-green-400">{audits.filter(a => a.statut === 'Fermé').length}</p>
              </div>
              <div className="bg-blue-500/20 backdrop-blur-lg rounded-2xl p-6 border border-blue-500/30">
                <p className="text-blue-200 text-sm mb-2">Taux Conformité</p>
                <p className="text-4xl font-bold text-blue-400">{stats.tauxConformite}%</p>
              </div>
              <div className="bg-orange-500/20 backdrop-blur-lg rounded-2xl p-6 border border-orange-500/30">
                <p className="text-orange-200 text-sm mb-2">En Attente</p>
                <p className="text-4xl font-bold text-orange-400">{audits.filter(a => a.statut !== 'Fermé').length}</p>
              </div>
            </div>

            {/* Tableau des Audits */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6">Programme d'Audits Internes</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-white/70 border-b border-white/20">
                      <th className="p-3 text-left">Audit</th>
                      <th className="p-3 text-left">Date</th>
                      <th className="p-3 text-left">Auditeur</th>
                      <th className="p-3 text-center">Conformité</th>
                      <th className="p-3 text-center">Observations</th>
                      <th className="p-3 text-center">Statut</th>
                      <th className="p-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {audits.map(audit => (
                      <tr key={audit.id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                        <td className="p-3 text-white font-semibold">{audit.titre}</td>
                        <td className="p-3 text-white/70">{audit.date}</td>
                        <td className="p-3 text-white/80">{audit.auditeur}</td>
                        <td className="p-3 text-center">
                          {audit.statut === 'Fermé' ? (
                            <div className="flex items-center justify-center space-x-2">
                              <div className="w-full bg-white/20 rounded-full h-2 w-24">
                                <div className={`h-2 rounded-full ${
                                  audit.conformite >= 90 ? 'bg-green-500' :
                                  audit.conformite >= 75 ? 'bg-blue-500' :
                                  'bg-orange-500'
                                }`} style={{ width: `${audit.conformite}%` }}></div>
                              </div>
                              <span className="text-white font-bold">{audit.conformite}%</span>
                            </div>
                          ) : (
                            <span className="text-white/50">-</span>
                          )}
                        </td>
                        <td className="p-3 text-center text-white/70">{audit.observations}</td>
                        <td className="p-3 text-center">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            audit.statut === 'Fermé' ? 'bg-green-500 text-white' :
                            audit.statut === 'En cours' ? 'bg-orange-500 text-white' :
                            'bg-blue-500 text-white'
                          }`}>
                            {audit.statut}
                          </span>
                        </td>
                        <td className="p-3 text-center">
                          <button
                            onClick={() => handleDeleteAudit(audit.id)}
                            className="text-red-400 hover:text-red-300 transition-colors"
                            title="Supprimer"
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Formations et Sensibilisation */}
        {activeSection === 'formations' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-white">Formations & Sensibilisation</h2>
                <p className="text-orange-400">Programme de développement des compétences SGS</p>
              </div>
              <button
                onClick={() => setShowFormationModal(true)}
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg flex items-center space-x-2"
              >
                <span className="text-xl">+</span>
                <span>Nouvelle Formation</span>
              </button>
            </div>

            {/* Stats Formations */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <p className="text-white/70 text-sm mb-2">Total Sessions</p>
                <p className="text-4xl font-bold text-white">{formations.length}</p>
              </div>
              <div className="bg-green-500/20 backdrop-blur-lg rounded-2xl p-6 border border-green-500/30">
                <p className="text-green-200 text-sm mb-2">Réalisées</p>
                <p className="text-4xl font-bold text-green-400">{formations.filter(f => f.statut === 'Fermé').length}</p>
              </div>
              <div className="bg-blue-500/20 backdrop-blur-lg rounded-2xl p-6 border border-blue-500/30">
                <p className="text-blue-200 text-sm mb-2">Participants</p>
                <p className="text-4xl font-bold text-blue-400">{stats.totalParticipants}</p>
              </div>
              <div className="bg-orange-500/20 backdrop-blur-lg rounded-2xl p-6 border border-orange-500/30">
                <p className="text-orange-200 text-sm mb-2">À Venir</p>
                <p className="text-4xl font-bold text-orange-400">{formations.filter(f => f.statut !== 'Fermé').length}</p>
              </div>
            </div>

            {/* Tableau des Formations */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6">Sessions de Formation</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-white/70 border-b border-white/20">
                      <th className="p-3 text-left">Formation</th>
                      <th className="p-3 text-left">Date</th>
                      <th className="p-3 text-left">Formateur</th>
                      <th className="p-3 text-center">Type</th>
                      <th className="p-3 text-center">Participants</th>
                      <th className="p-3 text-center">Statut</th>
                      <th className="p-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {formations.map(formation => (
                      <tr key={formation.id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                        <td className="p-3 text-white font-semibold">{formation.titre}</td>
                        <td className="p-3 text-white/70">{formation.date}</td>
                        <td className="p-3 text-white/80">{formation.formateur}</td>
                        <td className="p-3 text-center">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            formation.type === 'Initiale' ? 'bg-blue-500 text-white' :
                            formation.type === 'Avancée' ? 'bg-purple-500 text-white' :
                            'bg-green-500 text-white'
                          }`}>
                            {formation.type}
                          </span>
                        </td>
                        <td className="p-3 text-center text-white font-bold">{formation.participants}</td>
                        <td className="p-3 text-center">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            formation.statut === 'Fermé' ? 'bg-green-500 text-white' :
                            formation.statut === 'En cours' ? 'bg-orange-500 text-white' :
                            'bg-blue-500 text-white'
                          }`}>
                            {formation.statut}
                          </span>
                        </td>
                        <td className="p-3 text-center">
                          <button
                            onClick={() => handleDeleteFormation(formation.id)}
                            className="text-red-400 hover:text-red-300 transition-colors"
                            title="Supprimer"
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Instance de Pilotage */}
        {activeSection === 'comite' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-white">Instance de Pilotage</h2>
              <p className="text-orange-400">Documents de référence et instances de sécurité</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-white/20">
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">📋</div>
                <h3 className="text-2xl font-bold text-white mb-2">Téléchargement des Documents</h3>
                <p className="text-white/70">Sélectionnez le document à télécharger</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {/* Comité Local de Gestion de Sécurité */}
                <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/10 rounded-xl p-6 border border-orange-500/30 hover:border-orange-500/50 transition-all duration-300">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 bg-orange-500/20 rounded-xl flex items-center justify-center">
                      <span className="text-3xl">👥</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">Comité Local</h4>
                      <p className="text-orange-300 text-sm">Gestion de Sécurité</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <label className="block">
                      <span className="text-white/80 text-sm mb-2 block">📄 Fichier à télécharger</span>
                      <div className="relative">
                        <input
                          type="file"
                          accept=".pdf,.xlsx,.xls,.doc,.docx"
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
                        />
                      </div>
                    </label>
                    
                    <button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2">
                      <span>📤</span>
                      <span>Télécharger le fichier</span>
                    </button>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <p className="text-white/60 text-xs text-center">
                      Formats acceptés : PDF, Excel, Word
                    </p>
                  </div>
                </div>
                
                {/* RST - Revue de Sécurité Technique */}
                <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-xl p-6 border border-blue-500/30 hover:border-blue-500/50 transition-all duration-300">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 bg-blue-500/20 rounded-xl flex items-center justify-center">
                      <span className="text-3xl">🔧</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">RST</h4>
                      <p className="text-blue-300 text-sm">Revue de Sécurité Technique</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <label className="block">
                      <span className="text-white/80 text-sm mb-2 block">📄 Fichier à télécharger</span>
                      <div className="relative">
                        <input
                          type="file"
                          accept=".pdf,.xlsx,.xls,.doc,.docx"
                          className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                        />
                      </div>
                    </label>
                    
                    <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2">
                      <span>📤</span>
                      <span>Télécharger le fichier</span>
                    </button>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <p className="text-white/60 text-xs text-center">
                      Formats acceptés : PDF, Excel, Word
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Information Section */}
              <div className="mt-8 max-w-4xl mx-auto">
                <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h4 className="text-white font-semibold mb-3 flex items-center">
                    <span className="mr-2">ℹ️</span>
                    Informations sur les instances
                  </h4>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-orange-300 font-medium mb-1">Comité Local de Gestion de Sécurité</p>
                      <p className="text-white/70">Instance de pilotage stratégique pour la supervision et l'amélioration continue du Système de Gestion de la Sécurité (SGS) de l'aéroport.</p>
                    </div>
                    <div>
                      <p className="text-blue-300 font-medium mb-1">Revue de Sécurité Technique (RST)</p>
                      <p className="text-white/70">Analyse technique approfondie des risques, incidents et mesures d'atténuation pour maintenir le niveau de sécurité requis.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Modal d'ajout de danger */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#1A1A1A] rounded-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">Ajouter un Nouveau Danger</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-white/60 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="md:col-span-2">
                <label className="block text-white mb-2 font-medium">Description du Danger *</label>
                <input
                  type="text"
                  value={nouveauDanger.danger}
                  onChange={(e) => setNouveauDanger({ ...nouveauDanger, danger: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Ex: FOD sur la piste principale"
                />
              </div>
              
              <div>
                <label className="block text-white mb-2 font-medium">Catégorie *</label>
                <select
                  value={nouveauDanger.categorie}
                  onChange={(e) => setNouveauDanger({ ...nouveauDanger, categorie: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {categories.map(c => (
                    <option key={c} value={c} className="bg-[#1A1A1A]">{c}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-white mb-2 font-medium">Statut Initial</label>
                <select
                  value={nouveauDanger.statut}
                  onChange={(e) => setNouveauDanger({ ...nouveauDanger, statut: e.target.value as 'Ouvert' | 'En cours' | 'Fermé' })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="Ouvert" className="bg-[#1A1A1A]">Ouvert</option>
                  <option value="En cours" className="bg-[#1A1A1A]">En cours</option>
                  <option value="Fermé" className="bg-[#1A1A1A]">Fermé</option>
                </select>
              </div>
              
              <div>
                <label className="block text-white mb-2 font-medium">Impact (1-5) *</label>
                <select
                  value={nouveauDanger.impact}
                  onChange={(e) => setNouveauDanger({ 
                    ...nouveauDanger, 
                    impact: parseInt(e.target.value),
                    impactNiveau: impactLevels.find(l => l.score === parseInt(e.target.value))?.niveau || ''
                  })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {impactLevels.map(l => (
                    <option key={l.score} value={l.score} className="bg-[#1A1A1A]">
                      {l.score} - {l.niveau}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-white mb-2 font-medium">Probabilité (1-5) *</label>
                <select
                  value={nouveauDanger.probabilite}
                  onChange={(e) => setNouveauDanger({ 
                    ...nouveauDanger, 
                    probabilite: parseInt(e.target.value),
                    probabiliteNiveau: probabiliteLevels.find(l => l.score === parseInt(e.target.value))?.niveau || ''
                  })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {probabiliteLevels.map(l => (
                    <option key={l.score} value={l.score} className="bg-[#1A1A1A]">
                      {l.score} - {l.niveau} ({l.quantitative})
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-white mb-2 font-medium">Date d'Ouverture</label>
                <input
                  type="date"
                  value={nouveauDanger.dateOuverture}
                  onChange={(e) => setNouveauDanger({ ...nouveauDanger, dateOuverture: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              
              <div>
                <label className="block text-white mb-2 font-medium">Date de Clôture Prévue</label>
                <input
                  type="date"
                  value={nouveauDanger.dateCloture}
                  onChange={(e) => setNouveauDanger({ ...nouveauDanger, dateCloture: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-white mb-2 font-medium">Plan d'Action *</label>
                <textarea
                  value={nouveauDanger.planAction}
                  onChange={(e) => setNouveauDanger({ ...nouveauDanger, planAction: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  rows={3}
                  placeholder="Décrivez les actions correctives à mettre en place..."
                />
              </div>
              
              <div>
                <label className="block text-white mb-2 font-medium">Pilote d'Action *</label>
                <input
                  type="text"
                  value={nouveauDanger.piloteAction}
                  onChange={(e) => setNouveauDanger({ ...nouveauDanger, piloteAction: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Ex: Chef de Service Exploitation"
                />
              </div>
              
              <div>
                <label className="block text-white mb-2 font-medium">Suivi d'Action</label>
                <input
                  type="text"
                  value={nouveauDanger.suiviAction}
                  onChange={(e) => setNouveauDanger({ ...nouveauDanger, suiviAction: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Ex: En cours - 50% réalisé"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-white mb-2 font-medium">📸 Photo du Danger</label>
                <div className="flex items-center space-x-4">
                  <label className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg cursor-pointer transition-all flex items-center space-x-2">
                    <span>📷 Choisir une photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                  {nouveauDanger.photo && (
                    <button
                      onClick={removePhoto}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-lg transition-all"
                    >
                      🗑️ Supprimer
                    </button>
                  )}
                </div>
                {nouveauDanger.photo && (
                  <div className="mt-4">
                    <img src={nouveauDanger.photo} alt="Prévisualisation" className="max-h-48 rounded-lg border border-white/20" />
                  </div>
                )}
              </div>
            </div>
            
            {/* Prévisualisation */}
            {nouveauDanger.impact && nouveauDanger.probabilite && (
              <div className="bg-white/10 rounded-lg p-4 mb-6">
                <h4 className="text-white font-semibold mb-2">Prévisualisation de l'Évaluation</h4>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-white/60 text-sm">Indice de Risque</div>
                    <div className="text-3xl font-bold text-orange-400">
                      {(nouveauDanger.impact || 3) * (nouveauDanger.probabilite || 3)}
                    </div>
                  </div>
                  <div>
                    <div className="text-white/60 text-sm">Criticité</div>
                    <div className={`text-lg font-bold ${
                      calculerCriticite((nouveauDanger.impact || 3) * (nouveauDanger.probabilite || 3)) === 'Inacceptable' ? 'text-red-400' :
                      calculerCriticite((nouveauDanger.impact || 3) * (nouveauDanger.probabilite || 3)) === 'Élevé' ? 'text-orange-400' :
                      calculerCriticite((nouveauDanger.impact || 3) * (nouveauDanger.probabilite || 3)) === 'Moyen' ? 'text-yellow-400' : 'text-green-400'
                    }`}>
                      {calculerCriticite((nouveauDanger.impact || 3) * (nouveauDanger.probabilite || 3))}
                    </div>
                  </div>
                  <div>
                    <div className="text-white/60 text-sm">Numéro</div>
                    <div className="text-lg font-mono text-white">DGR-2026-{String(dangers.length + 1).padStart(3, '0')}</div>
                  </div>
                </div>
              </div>
            )}
            
            <div className="flex space-x-4">
              <button
                onClick={handleAddDanger}
                className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all"
              >
                ✅ Enregistrer le Danger
              </button>
              <button
                onClick={() => setShowAddModal(false)}
                className="px-6 py-3 rounded-lg font-semibold border border-white/30 text-white hover:bg-white/10 transition-all"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal d'ajout d'action */}
      {showActionModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#1A1A1A] rounded-xl p-6 w-full max-w-2xl border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">✅ Nouvelle Action Prioritaire</h3>
              <button onClick={() => setShowActionModal(false)} className="text-white/60 hover:text-white text-2xl">×</button>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-white mb-2 font-medium">Titre de l'action *</label>
                <input
                  type="text"
                  value={nouvelleAction.titre}
                  onChange={(e) => setNouvelleAction({ ...nouvelleAction, titre: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Ex: Inspection FOD renforcée"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-white mb-2 font-medium">Description *</label>
                <textarea
                  value={nouvelleAction.description}
                  onChange={(e) => setNouvelleAction({ ...nouvelleAction, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  rows={3}
                  placeholder="Décrivez l'action à mettre en place..."
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Responsable *</label>
                <input
                  type="text"
                  value={nouvelleAction.responsable}
                  onChange={(e) => setNouvelleAction({ ...nouvelleAction, responsable: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Ex: Chef de Service Pistes"
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Échéance</label>
                <input
                  type="date"
                  value={nouvelleAction.echeance}
                  onChange={(e) => setNouvelleAction({ ...nouvelleAction, echeance: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-white mb-2 font-medium">Priorité</label>
                <select
                  value={nouvelleAction.priorite}
                  onChange={(e) => setNouvelleAction({ ...nouvelleAction, priorite: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="Critique">Critique</option>
                  <option value="Haute">Haute</option>
                  <option value="Moyenne">Moyenne</option>
                  <option value="Basse">Basse</option>
                </select>
              </div>
            </div>
            <div className="flex space-x-4 mt-6">
              <button
                onClick={handleAddAction}
                className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all"
              >
                ✅ Ajouter l'action
              </button>
              <button
                onClick={() => setShowActionModal(false)}
                className="px-6 py-3 rounded-lg font-semibold border border-white/30 text-white hover:bg-white/10 transition-all"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal d'ajout d'audit */}
      {showAuditModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#1A1A1A] rounded-xl p-6 w-full max-w-2xl border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">🔍 Nouvel Audit Interne</h3>
              <button onClick={() => setShowAuditModal(false)} className="text-white/60 hover:text-white text-2xl">×</button>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-white mb-2 font-medium">Titre de l'audit *</label>
                <input
                  type="text"
                  value={nouvelAudit.titre}
                  onChange={(e) => setNouvelAudit({ ...nouvelAudit, titre: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Ex: Audit Piste et Taxiways"
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Date</label>
                <input
                  type="date"
                  value={nouvelAudit.date}
                  onChange={(e) => setNouvelAudit({ ...nouvelAudit, date: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Auditeur *</label>
                <input
                  type="text"
                  value={nouvelAudit.auditeur}
                  onChange={(e) => setNouvelAudit({ ...nouvelAudit, auditeur: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Ex: Ahmed Benali"
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Taux de Conformité (%)</label>
                <input
                  type="number"
                  value={nouvelAudit.conformite}
                  onChange={(e) => setNouvelAudit({ ...nouvelAudit, conformite: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                  min="0"
                  max="100"
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Nombre d'observations</label>
                <input
                  type="number"
                  value={nouvelAudit.observations}
                  onChange={(e) => setNouvelAudit({ ...nouvelAudit, observations: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                  min="0"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-white mb-2 font-medium">Statut</label>
                <select
                  value={nouvelAudit.statut}
                  onChange={(e) => setNouvelAudit({ ...nouvelAudit, statut: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="Ouvert">Ouvert</option>
                  <option value="En cours">En cours</option>
                  <option value="Fermé">Fermé</option>
                </select>
              </div>
            </div>
            <div className="flex space-x-4 mt-6">
              <button
                onClick={handleAddAudit}
                className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all"
              >
                ✅ Ajouter l'audit
              </button>
              <button
                onClick={() => setShowAuditModal(false)}
                className="px-6 py-3 rounded-lg font-semibold border border-white/30 text-white hover:bg-white/10 transition-all"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal d'ajout de formation */}
      {showFormationModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#1A1A1A] rounded-xl p-6 w-full max-w-2xl border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">🎓 Nouvelle Formation</h3>
              <button onClick={() => setShowFormationModal(false)} className="text-white/60 hover:text-white text-2xl">×</button>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-white mb-2 font-medium">Titre de la formation *</label>
                <input
                  type="text"
                  value={nouvelleFormation.titre}
                  onChange={(e) => setNouvelleFormation({ ...nouvelleFormation, titre: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Ex: Formation SGS Initiale"
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Date</label>
                <input
                  type="date"
                  value={nouvelleFormation.date}
                  onChange={(e) => setNouvelleFormation({ ...nouvelleFormation, date: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Formateur *</label>
                <input
                  type="text"
                  value={nouvelleFormation.formateur}
                  onChange={(e) => setNouvelleFormation({ ...nouvelleFormation, formateur: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Ex: Resp. Formation"
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Nombre de participants</label>
                <input
                  type="number"
                  value={nouvelleFormation.participants}
                  onChange={(e) => setNouvelleFormation({ ...nouvelleFormation, participants: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Type</label>
                <select
                  value={nouvelleFormation.type}
                  onChange={(e) => setNouvelleFormation({ ...nouvelleFormation, type: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="Initiale">Initiale</option>
                  <option value="Avancée">Avancée</option>
                  <option value="Sensibilisation">Sensibilisation</option>
                  <option value="Certification">Certification</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-white mb-2 font-medium">Statut</label>
                <select
                  value={nouvelleFormation.statut}
                  onChange={(e) => setNouvelleFormation({ ...nouvelleFormation, statut: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="Ouvert">Ouvert</option>
                  <option value="En cours">En cours</option>
                  <option value="Fermé">Fermé</option>
                </select>
              </div>
            </div>
            <div className="flex space-x-4 mt-6">
              <button
                onClick={handleAddFormation}
                className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all"
              >
                ✅ Ajouter la formation
              </button>
              <button
                onClick={() => setShowFormationModal(false)}
                className="px-6 py-3 rounded-lg font-semibold border border-white/30 text-white hover:bg-white/10 transition-all"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de visualisation de photo */}
      {selectedPhoto && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="relative max-w-5xl max-h-[90vh]">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-12 right-0 text-white/80 hover:text-white text-3xl"
            >
              ×
            </button>
            <img src={selectedPhoto} alt="Danger" className="max-w-full max-h-[85vh] rounded-lg shadow-2xl" />
          </div>
        </div>
      )}
    </div>
  );
}
