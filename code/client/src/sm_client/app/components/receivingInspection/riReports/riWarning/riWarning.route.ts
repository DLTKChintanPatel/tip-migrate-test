// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const riWarningRoute: Routes = [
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
