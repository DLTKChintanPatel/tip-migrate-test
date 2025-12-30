import { Routes } from '@angular/router';

export const TmReportsRoutes: Routes = [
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
