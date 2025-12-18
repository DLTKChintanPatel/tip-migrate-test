import { Routes } from '@angular/router';

export const ContractToLocationRelationRoutes: Routes = [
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
