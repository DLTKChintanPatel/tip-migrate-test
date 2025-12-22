import { Routes } from '@angular/router';

export const riLotCertificationLetterRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./riLotCertificationLetter.component').then(m => m.RiLotCertificationLetter)
  }
];
