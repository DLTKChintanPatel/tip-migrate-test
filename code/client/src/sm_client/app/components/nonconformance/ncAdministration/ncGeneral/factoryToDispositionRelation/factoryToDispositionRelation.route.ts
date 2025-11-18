// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const factoryToDispositionRelationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./factoryToDispositionRelation.component').then(m => m.FactoryToDispositionRelation),
    children: [
      {
        path: '',
        redirectTo: 'factorytodispositionrelationquery',
        pathMatch: 'full'
      },
      {
        path: 'factorytodispositionrelationquery',
        loadComponent: () => import('./factoryToDispositionRelationQuery/factoryToDispositionRelationQuery.component').then(m => m.FactoryToDispositionRelationQuery)
      },
      {
        path: 'factorytodispositionrelationlist',
        loadComponent: () => import('./factoryToDispositionRelationList/factoryToDispositionRelationList.component').then(m => m.FactoryToDispositionRelationList)
      },
      {
        path: 'factorytodispositionrelationresult',
        loadComponent: () => import('./factoryToDispositionRelationResult/factoryToDispositionRelationResult.component').then(m => m.FactoryToDispositionRelationResult)
      }
    ]
  }
];
