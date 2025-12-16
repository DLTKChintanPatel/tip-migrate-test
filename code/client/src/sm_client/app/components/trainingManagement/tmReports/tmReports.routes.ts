import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * TM Reports Routes (Tier 2)
 *
 * Defines routes for the TM Reports section and its child views.
 * Colocated with the tmReports component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmReports.component').then(m => m.TmReports),
    children: [
      {
        path: '',
        redirectTo: 'skilllevelbypersonnel',
        pathMatch: 'full'
      },
      {
        path: 'skilllevelbypersonnel',
        loadComponent: () => import('./skillLevelByPersonnel/tmSkillLevelByPersonnel.component').then(m => m.TmSkillLevelByPersonnel)
      },
      {
        path: 'skillsexpiration',
        loadComponent: () => import('./skillsExpiration/tmSkillsExpiration.component').then(m => m.TmSkillsExpiration)
      }
    ]
  }
];

export const TmReportsRoutes = applyUnsavedChangesGuard(routes);
