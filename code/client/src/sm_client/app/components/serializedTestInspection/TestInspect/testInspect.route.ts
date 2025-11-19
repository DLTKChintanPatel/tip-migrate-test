// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const testInspectRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./testInspect.component').then(m => m.TestInspectComponent),
    children: [
      {
        path: '',
        redirectTo: 'testinspectcreate',
        pathMatch: 'full'
      },
      {
        path: 'testinspectcreate',
        loadComponent: () => import('./testInspectCreate/testInspectCreate.component').then(m => m.TestInspectCreateComponent)
      },
      {
        path: 'testinspectnccreate',
        loadComponent: () => import('src/sm_client/app/components/shopFloorExecution/sfeTestInspect/sfeTestInspectNcCreate/sfeTestInspectNcCreate.component').then(m => m.SfeTestInspectNcCreateComponent)
      }
    ]
  }
];
