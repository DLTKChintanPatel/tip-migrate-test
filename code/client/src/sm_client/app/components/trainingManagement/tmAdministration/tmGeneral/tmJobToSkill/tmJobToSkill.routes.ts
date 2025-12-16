import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

/**
 * TM Job To Skill Routes (Tier 4)
 *
 * Defines routes for the TM Job To Skill screen and its child views.
 * Colocated with the tmJobToSkill component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmJobToSkill.component').then(m => m.TmJobToSkill),
    children: [
      {
        path: '',
        redirectTo: 'tmjobtoskillquery',
        pathMatch: 'full'
      },
      {
        path: 'tmjobtoskillquery',
        loadComponent: () => import('./tmJobToSkillQuery/tmJobToSkillQuery.component').then(m => m.TmJobToSkillQuery)
      },
      {
        path: 'tmjobtoskilllist',
        loadComponent: () => import('./tmJobToSkillList/tmJobToSkillList.component').then(m => m.TmJobToSkillList)
      },
      {
        path: 'tmjobtoskillrelation',
        loadComponent: () => import('./tmJobToSkillRelation/tmJobToSkillRelation.component').then(m => m.TmJobToSkillRelation)
      }
    ]
  }
];

export const TmJobToSkillRoutes = applyUnsavedChangesGuard(routes);
