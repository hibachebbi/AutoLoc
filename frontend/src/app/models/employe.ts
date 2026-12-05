export interface Employe {
  idEmploye: number;
  nom: string;
  prenom: string;
  role: string;
  agence?: {
    idAgence: number;
  } | null;
}
