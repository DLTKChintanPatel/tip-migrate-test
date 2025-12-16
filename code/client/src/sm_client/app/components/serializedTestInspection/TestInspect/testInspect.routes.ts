import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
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

export const testInspectRoute = applyUnsavedChangesGuard(routes);
