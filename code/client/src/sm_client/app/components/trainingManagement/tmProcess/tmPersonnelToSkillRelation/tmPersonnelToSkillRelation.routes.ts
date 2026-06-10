import { Routes } from '@angular/router';

export const TmPersonnelToSkillRelationRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmPersonnelToSkillRelation.component').then(m => m.TmPersonnelToSkillRelationComponent),
    children: [
      {
        path: '',
        redirectTo: 'tmpersonneltoskillrelationlist',
        pathMatch: 'full'
      },
      {
        path: 'tmpersonneltoskillrelationlist',
        loadComponent: () => import('./tmPersonnelToSkillRelationList/tmPersonnelToSkillRelationList.component').then(m => m.TmPersonnelToSkillRelationListComponent)
      },
      {
        path: 'tmskillrelationlist',
        loadComponent: () => import('./tmSkillRelationList/tmSkillRelationList.component').then(m => m.TmSkillRelationListComponent)
      }
    ]
  }
];
