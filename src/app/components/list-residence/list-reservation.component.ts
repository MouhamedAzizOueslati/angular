import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Subject, switchMap, startWith, catchError, of } from 'rxjs';
import { ResidenceApiService } from '../../services/residence-api.service';
import { Residence } from '../../models/residence.model';

@Component({
  selector: 'app-list-residence',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './list-residence.component.html',
  styleUrl: './list-residence.component.css',
})
export class ListResidenceComponent {
  private residenceApi = inject(ResidenceApiService);
  private refresh$ = new Subject<void>();
  error: string | null = null;

  residences$ = this.refresh$.pipe(
    startWith(void 0),
    switchMap(() =>
      this.residenceApi.getAll().pipe(
        catchError((err) => {
          this.error =
            err?.error?.message ||
            'Impossible de charger les résidences. Vérifie que le backend tourne sur http://localhost:3000.';
          return of([] as Residence[]);
        })
      )
    )
  );

  deleteResidence(id: number) {
    this.residenceApi.delete(id).subscribe({
      next: () => {
        this.error = null;
        this.refresh$.next();
      },
      error: () => {
        this.error = 'Erreur lors de la suppression.';
      },
    });
  }
}

