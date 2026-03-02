import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../constants/api';
import { Residence } from '../models/residence.model';

type CreateResidencePayload = Omit<Residence, 'id' | 'image'> & { image?: string };
const DEFAULT_IMAGE_URL = 'https://via.placeholder.com/600x400?text=Residence';

@Injectable({
  providedIn: 'root',
})
export class ResidenceApiService {
  private readonly baseUrl = `${API_BASE_URL}/residences`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Residence[]> {
    return this.http.get<Residence[]>(this.baseUrl);
  }

  getById(id: number): Observable<Residence> {
    return this.http.get<Residence>(`${this.baseUrl}/${id}`);
  }

  create(payload: CreateResidencePayload): Observable<unknown> {
    return this.http.post(this.baseUrl, { ...payload, image: payload.image ?? DEFAULT_IMAGE_URL });
  }

  delete(id: number): Observable<unknown> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}

