import { Routes } from '@angular/router';

export const TmSkillLevelRoute: Routes = [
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
