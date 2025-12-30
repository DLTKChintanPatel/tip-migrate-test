import { Routes } from '@angular/router';

export const TmSkillClassificationRoutes: Routes = [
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
