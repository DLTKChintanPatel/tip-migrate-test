import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./riLotCertificationLetter.component').then(m => m.RiLotCertificationLetter)
  }
];

export const riLotCertificationLetterRoute = applyUnsavedChangesGuard(routes);
