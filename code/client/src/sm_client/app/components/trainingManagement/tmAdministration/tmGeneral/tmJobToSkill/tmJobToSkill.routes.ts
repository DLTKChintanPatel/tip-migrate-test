import { Routes } from '@angular/router';

export const TmJobToSkillRoutes: Routes = [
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
