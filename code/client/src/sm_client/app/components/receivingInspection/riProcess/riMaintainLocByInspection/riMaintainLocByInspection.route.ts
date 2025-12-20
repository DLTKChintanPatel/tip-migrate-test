// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const riMaintainLocByInspectionRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./riMaintainLocByInspection.component').then(m => m.RiMaintainLocByInspection),
    children: [
      {
        path: '',
        redirectTo: 'rimaintainlocbyinspectionquery',
        pathMatch: 'full'
      },
      {
        path: 'rimaintainlocbyinspectionquery',
        loadComponent: () => import('./riMaintainLocByInspectionQuery/riMaintainLocByInspectionQuery.component').then(m => m.RiMaintainLocByInspectionQuery)
      },
      {
        path: 'rimaintainlocbyinspectionlist',
        loadComponent: () => import('./riMaintainLocByInspectionList/riMaintainLocByInspectionList.component').then(m => m.RiMaintainLocByInspectionList)
      },
      {
        path: 'rimaintainlocbyinspectionformview',
        loadComponent: () => import('./riMaintainLocByInspectionFormView/riMaintainLocByInspectionFormView.component').then(m => m.RiMaintainLocByInspectionFormView)
      }
    ]
  }
];
