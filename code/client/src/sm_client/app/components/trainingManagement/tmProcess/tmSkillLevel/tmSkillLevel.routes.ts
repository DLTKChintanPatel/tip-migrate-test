import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

/**
 * TM Skill Level Screen Routes (Tier 3)
 *
 * Defines routes for the TM Skill Level screen and its child views.
 * Colocated with the tmSkillLevel component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmSkillLevel.component').then(m => m.TmSkillLevel),
    children: [
      {
        path: '',
        redirectTo: 'tmskilllevelquery',
        pathMatch: 'full'
      },
      {
        path: 'tmskilllevelquery',
        loadComponent: () => import('./tmSkillLevelQuery/tmSkillLevelQuery.component').then(m => m.TmSkillLevelQuery)
      },
      {
        path: 'tmskilllevellist',
        loadComponent: () => import('./tmSkillLevelList/tmSkillLevelList.component').then(m => m.TmSkillLevelList)
      },
      {
        path: 'tmskillleveldetail',
        loadComponent: () => import('./tmSkillLevelDetail/tmSkillLevelDetail.component').then(m => m.TmSkillLevelDetail)
      },
      {
        path: 'tmskillleveltraining',
        loadComponent: () => import('./tmSkillLevelTraining/tmSkillLevelTraining.component').then(m => m.TmSkillLevelTraining)
      }
    ]
  }
];

export const TmSkillLevelRoute = applyUnsavedChangesGuard(routes);
