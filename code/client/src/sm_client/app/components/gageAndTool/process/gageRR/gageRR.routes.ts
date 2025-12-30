import { Routes } from '@angular/router';

export const GageRRRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./gageRR.component').then(m => m.GageRR),
    children: [
      {
        path: '',
        redirectTo: 'gagerrquery',
        pathMatch: 'full'
      },
      {
        path: 'gagerrquery',
        loadComponent: () => import('./gageRRQuery/gageRRQuery.component').then(m => m.GageRRQuery)
      },
      {
        path: 'gagerrlist',
        loadComponent: () => import('./gageRRList/gageRRList.component').then(m => m.GageRRList)
      },
      {
        path: 'gagerranalysis',
        loadComponent: () => import('./gageRRAnalysis/gageRRAnalysis.component').then(m => m.GageRRAnalysis),
        children: [
          {
            path: '',
            redirectTo: 'gagerrappraiser',
            pathMatch: 'full'
          },
          {
            path: 'gagerrappraiser',
            loadComponent: () => import('./gageRRAnalysis/gageRRAppraiser/gageRRAppraiser.component').then(m => m.GageRRAppraiser)
          },
          {
            path: 'gagerrsummary',
            loadComponent: () => import('./gageRRAnalysis/gageRRSummary/gageRRSummary.component').then(m => m.GageRRSummary)
          }
        ]
      }
    ]
  }
];
