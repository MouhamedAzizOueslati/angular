import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ResidenceApiService } from '../../services/residence-api.service';

@Component({
  selector: 'app-add-residence',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-residence.component.html',
  styleUrl: './add-residence.component.css',
})
export class AddResidenceComponent {
  error: string | null = null;

  name = '';
  address = '';
  image = '';
  status: 'AVAILABLE' | 'RESERVED' | 'MAINTENANCE' = 'AVAILABLE';

  constructor(
    private residenceApi: ResidenceApiService,
    private router: Router
  ) {}

  save() {
    if (!this.name || !this.address || !this.image || !this.status) {
      this.error = 'Tous les champs sont obligatoires.';
      return;
    }

    this.residenceApi
      .create({
        name: this.name,
        address: this.address,
        image: this.image,
        status: this.status,
      })
      .subscribe({
        next: () => this.router.navigate(['/list']),
        error: (err) => {
          this.error =
            err?.error?.message ||
            "Erreur d'ajout de résidence. Vérifie que le backend tourne sur http://localhost:3000.";
        },
      });

    this.name = '';
    this.address = '';
    this.image = '';
    this.status = 'AVAILABLE';
    this.error = null;
  }
}

