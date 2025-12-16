import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./riWarning.component').then(m => m.RiWarning),
    children: [
      {
        path: '',
        redirectTo: 'riwarningrecipient',
        pathMatch: 'full'
      },
      {
        path: 'riwarningrecipient',
        loadComponent: () => import('./riWarningRecipient/riWarningRecipient.component').then(m => m.RiWarningRecipient)
      },
      {
        path: 'riwarningschedule',
        loadComponent: () => import('./riWarningSchedule/riWarningSchedule.component').then(m => m.RiWarningSchedule)
      }
    ]
  }
];

export const riWarningRoute = applyUnsavedChangesGuard(routes);
