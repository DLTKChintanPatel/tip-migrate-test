import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./processMonthlyResults.component').then(m => m.ProcessMonthlyResults),
    children: [
      {
        path: '',
        redirectTo: 'onemonth',
        pathMatch: 'full'
      },
      {
        path: 'onemonth',
        loadComponent: () => import('./oneMonth/oneMonth.component').then(m => m.OneMonth)
      },
      {
        path: 'threemonth',
        loadComponent: () => import('./threeMonth/threeMonth.component').then(m => m.ThreeMonth)
      },
      {
        path: 'sixmonth',
        loadComponent: () => import('./sixMonth/sixMonth.component').then(m => m.SixMonth)
      },
      {
        path: 'twelvemonth',
        loadComponent: () => import('./twelveMonth/twelveMonth.component').then(m => m.TwelveMonth)
      },
      {
        path: 'pmrcorrectiveaction',
        loadComponent: () => import('./pmrCorrectiveAction/pmrCorrectiveAction.component').then(m => m.PmrCorrectiveAction)
      },
      {
        path: 'pmrnonconformance',
        loadComponent: () => import('./pmrNonconformance/pmrNonconformance.component').then(m => m.PmrNonconformance)
      },
      {
        path: 'podelivery',
        loadComponent: () => import('./poDelivery/poDelivery.component').then(m => m.PoDelivery)
      },
      {
        path: 'qualitative',
        loadComponent: () => import('./qualitative/qualitative.component').then(m => m.Qualitative)
      },
      {
        path: 'receivingdelivery',
        loadComponent: () => import('./receivingDelivery/receivingDelivery.component').then(m => m.ReceivingDelivery)
      },
      {
        path: 'receivingquality',
        loadComponent: () => import('./receivingQuality/receivingQuality.component').then(m => m.ReceivingQuality)
      }
    ]
  }
];

export const ProcessMonthlyResultsRoute = applyUnsavedChangesGuard(routes);
