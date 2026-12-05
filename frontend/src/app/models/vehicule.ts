export interface Vehicule {
  idVehicule: number;
  immatriculation: string;
  marque: string;
  modele: string;
  categorie: string;
  tarifJournalier: number;
  statut: string;
  agence?: {
    idAgence: number;
  } | null;
}
