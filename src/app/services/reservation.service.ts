import { Injectable, signal } from '@angular/core';
import { Reservation } from '../models/reservation.model';

@Injectable({
  providedIn: 'root',
})
export class ReservationService {
  private nextId = 1;
  reservations = signal<Reservation[]>([]);

  add(reservation: Omit<Reservation, 'id'>) {
    const newReservation: Reservation = { id: this.nextId++, ...reservation };
    this.reservations.update((list) => [...list, newReservation]);
  }

  remove(id: number) {
    this.reservations.update((list) => list.filter((r) => r.id !== id));
  }

  getById(id: number): Reservation | undefined {
    return this.reservations().find((r) => r.id === id);
  }
}

