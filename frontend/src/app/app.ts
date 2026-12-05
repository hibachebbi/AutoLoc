import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

import { PaiementService } from './services/paiement.service';
import { Paiement } from './models/paiement';


import { ReservationService } from './services/reservation.service';
import { Reservation } from './models/reservation';

import { EmployeService } from './services/employe.service';
import { Employe } from './models/employe';

import { AgenceService } from './services/agence.service';
import { Agence } from './models/agence';

import { VehiculeService } from './services/vehicule.service';
import { Vehicule } from './models/vehicule';

import { ClientService } from './services/client.service';
import { Client } from './models/client';

@Component({
  imports: [RouterOutlet, CommonModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {

  agences: Agence[] = [];
  reservations: Reservation[] = [];
  employes: Employe[] = [];
  paiements: Paiement[] = [];
  vehicules: Vehicule[] = [];
  clients: Client[] = [];
  erreur = '';

  constructor(
    private agenceService: AgenceService,
    private vehiculeService: VehiculeService,
    private clientService: ClientService,
    private paiementService: PaiementService,
    private employeService: EmployeService,
    private reservationService: ReservationService
  ) {}

  goToSection(sectionId: string): void {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  ngOnInit(): void {

    // Chargement des agences
    this.agenceService.getAgences().subscribe({
      next: (data) => {
        this.agences = data;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des agences :', error);
        this.erreur = 'Impossible de charger les agences.';
      }
    });

    // Chargement des véhicules
    this.vehiculeService.getVehicules().subscribe({
      next: (data) => {
        this.vehicules = data;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des véhicules :', error);
      }
    });
     
    this.paiementService.getPaiements().subscribe({
  next: (data) => {
    this.paiements = data;
    console.log('Paiements chargés :', data);
  },
  error: (error) => {
    console.error('Erreur lors du chargement des paiements :', error);
  }
});
    // Chargement des clients
    this.clientService.getClients().subscribe({
      next: (data) => {
        this.clients = data;
        console.log('Clients chargés :', data);
      },
      error: (error) => {
        console.error('Erreur lors du chargement des clients :', error);
      }
    });

     this.reservationService.getReservations().subscribe({
  next: (data) => {
    this.reservations = data;
    console.log('Réservations chargées :', data);
  },
  error: (error) => {
    console.error('Erreur lors du chargement des réservations :', error);
  }
});
    this.employeService.getEmployes().subscribe({
  next: (data) => {
    this.employes = data;
    console.log('Employés chargés :', data);
  },
  error: (error) => {
    console.error('Erreur lors du chargement des employés :', error);
  }
});

  }
}
