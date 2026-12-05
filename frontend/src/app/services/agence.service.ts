import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Agence } from '../models/agence';

@Injectable({
  providedIn: 'root'
})
export class AgenceService {

  private apiUrl = '/api/agences';

  constructor(private http: HttpClient) {}

  getAgences(): Observable<Agence[]> {
    return this.http.get<Agence[]>(this.apiUrl);
  }
}
