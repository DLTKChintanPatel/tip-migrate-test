import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * TM Skill Classification Routes
 *
 * Defines routes for the TM Skill Classification screen and its child views.
 * Colocated with the tmSkillClassification component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmSkillClassification.component').then(m => m.TmSkillClassification),
    children: [
      {
        path: '',
        redirectTo: 'tmskillclassificationquery',
        pathMatch: 'full'
      },
      {
        path: 'tmskillclassificationquery',
        loadComponent: () => import('./tmSkillClassificationQuery/tmSkillClassificationQuery.component').then(m => m.TmSkillClassificationQuery)
      },
      {
        path: 'tmskillclassificationlist',
        loadComponent: () => import('./tmSkillClassificationList/tmSkillClassificationList.component').then(m => m.TmSkillClassificationList)
      },
      {
        path: 'tmskillclassificationformview',
        loadComponent: () => import('./tmSkillClassificationFormView/tmSkillClassificationFormView.component').then(m => m.TmSkillClassificationFormView)
      }
    ]
  }
];

export const TmSkillClassificationRoutes = applyUnsavedChangesGuard(routes);
