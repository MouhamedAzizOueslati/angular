import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { catchError, map, of, switchMap } from 'rxjs';
import { ResidenceApiService } from '../../services/residence-api.service';
import { Residence } from '../../models/residence.model';

@Component({
  selector: 'app-residence-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './residence-detail.component.html',
  styleUrl: './residence-detail.component.css',
})
export class ResidenceDetailComponent {
  private route = inject(ActivatedRoute);
  private residenceApi = inject(ResidenceApiService);

  error: string | null = null;

  residence$ = this.route.paramMap.pipe(
    map((p) => Number(p.get('id'))),
    switchMap((id) =>
      this.residenceApi.getById(id).pipe(
        catchError(() => {
          this.error = 'Résidence introuvable ou backend indisponible.';
          return of(null as Residence | null);
        })
      )
    )
  );
}

