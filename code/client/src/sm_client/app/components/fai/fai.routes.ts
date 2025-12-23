import { Routes } from '@angular/router';

export const FaiRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./fai.component').then(m => m.FaiComponent),
    children: [
      {
        path: '',
        redirectTo: 'faiquery',
        pathMatch: 'full'
      },

      // FAI Query
      {
        path: 'faiquery',
        loadComponent: () => import('./faiQuery/faiQuery.component').then(m => m.FaiQueryComponent)
      },

      // FAI List
      {
        path: 'failist',
        loadComponent: () => import('./faiList/faiList.component').then(m => m.FaiListComponent)
      },

      // FAI Inspect
      {
        path: 'faiinspect',
        loadComponent: () => import('./faiInspect/faiInspect.component').then(m => m.FaiInspectComponent)
      }
    ]
  }
];
