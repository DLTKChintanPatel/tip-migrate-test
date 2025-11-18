// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const riMasterRelationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./riMasterRelation.component').then(m => m.RiMasterRelation),
    children: [
      {
        path: '',
        redirectTo: 'rimasterrelationquery',
        pathMatch: 'full'
      },
      {
        path: 'rimasterrelationquery',
        loadComponent: () => import('./riMasterRelationQuery/riMasterRelationQuery.component').then(m => m.RiMasterRelationQuery)
      },
      {
        path: 'rimasterrelationlist',
        loadComponent: () => import('./riMasterRelationList/riMasterRelationList.component').then(m => m.RiMasterRelationList)
      },
      {
        path: 'rimasterrelationsampling',
        loadComponent: () => import('./riMasterRelationSampling/riMasterRelationSampling.component').then(m => m.RiMasterRelationSampling)
      },
      {
        path: 'rimasterrelationfirstreceipt',
        loadComponent: () => import('./riMasterRelationFirstReceipt/riMasterRelationFirstReceipt.component').then(m => m.RiMasterRelationFirstReceipt)
      },
      {
        path: 'rimasterrelationskiplot',
        loadComponent: () => import('./riMasterRelationSkipLot/riMasterRelationSkipLot.component').then(m => m.RiMasterRelationSkipLot)
      }
    ]
  }
];
