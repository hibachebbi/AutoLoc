export interface Paiement {
  idPaiement: number;
  montant: number;
  datePaiement: string;
  modePaiement: string;
  contrat?: {
    idContrat: number;
  } | null;
}
