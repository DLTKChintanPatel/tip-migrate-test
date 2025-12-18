import { Routes } from '@angular/router';

export const SubscriptionIdentifierRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./subscriptionIdentifier.component').then(m => m.SubscriptionIdentifier),
    children: [
      {
        path: '',
        redirectTo: 'subscriptionidentifierquery',
        pathMatch: 'full'
      },
      {
        path: 'subscriptionidentifierquery',
        loadComponent: () => import('./subscriptionIdentifierQuery/subscriptionIdentifierQuery.component').then(m => m.SubscriptionIdentifierQuery)
      },
      {
        path: 'subscriptionidentifierlist',
        loadComponent: () => import('./subscriptionIdentifierList/subscriptionIdentifierList.component').then(m => m.SubscriptionIdentifierList)
      },
      {
        path: 'subscriptionidentifierformview',
        loadComponent: () => import('./subscriptionIdentifierFormView/subscriptionIdentifierFormView.component').then(m => m.SubscriptionIdentifierFormView)
      }
    ]
  }
];
