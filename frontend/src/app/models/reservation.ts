export interface Reservation {
  idReservation: number;
  dateDebut: string;
  dateFin: string;
  statut: string;
  client?: {
    idClient: number;
    nom: string;
    prenom: string;
  } | null;
  vehicule?: {
    idVehicule: number;
    marque: string;
    modele: string;
    immatriculation: string;
  } | null;
}
