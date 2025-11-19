import { Routes } from '@angular/router';

/**
 * TM Personnel To Skill Relation Screen Routes (Tier 3)
 *
 * Defines routes for the TM Personnel To Skill Relation screen and its child views.
 * Colocated with the tmPersonnelToSkillRelation component for better maintainability.
 */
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
