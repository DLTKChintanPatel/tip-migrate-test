import { Routes } from '@angular/router';

export const LetterDistributionRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./letterDistribution.component').then(m => m.LetterDistributionComponent),
    children: [
      {
        path: '',
        redirectTo: 'letterdistributionquery',
        pathMatch: 'full'
      },
      {
        path: 'letterdistributionquery',
        loadComponent: () => import('./letterDistributionQuery/letterDistributionQuery.component').then(m => m.LetterDistributionQueryComponent)
      },
      {
        path: 'letterdistributionlist',
        loadComponent: () => import('./letterDistributionList/letterDistributionList.component').then(m => m.LetterDistributionListComponent)
      },
      {
        path: 'letterdistributionformview',
        loadComponent: () => import('./letterDistributionFormView/letterDistributionFormView.component').then(m => m.LetterDistributionFormViewComponent)
      }
    ]
  }
];
