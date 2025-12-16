import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./contractToLocationRelation.component').then(m => m.ContractToLocationRelation),
    children: [
      {
        path: '',
        redirectTo: 'contracttolocationrelationquery',
        pathMatch: 'full'
      },
      {
        path: 'contracttolocationrelationquery',
        loadComponent: () => import('./contractToLocationRelationQuery/contractToLocationRelationQuery.component').then(m => m.ContractToLocationRelationQuery)
      },
      {
        path: 'contracttolocationrelationlist',
        loadComponent: () => import('./contractToLocationRelationList/contractToLocationRelationList.component').then(m => m.ContractToLocationRelationList)
      },
      {
        path: 'contracttolocationrelationlocationcode',
        loadComponent: () => import('./contractToLocationRelationLocationCode/contractToLocationRelationLocationCode.component').then(m => m.ContractToLocationRelationLocationCode)
      }
    ]
  }
];

export const ContractToLocationRelationRoutes = applyUnsavedChangesGuard(routes);
