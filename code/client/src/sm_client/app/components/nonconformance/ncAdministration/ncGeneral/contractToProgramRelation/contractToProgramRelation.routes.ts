import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./contractToProgramRelation.component').then(m => m.ContractToProgramRelation),
    children: [
      {
        path: '',
        redirectTo: 'contracttoprogramrelationquery',
        pathMatch: 'full'
      },
      {
        path: 'contracttoprogramrelationquery',
        loadComponent: () => import('./contractToProgramRelationQuery/contractToProgramRelationQuery.component').then(m => m.ContractToProgramRelationQuery)
      },
      {
        path: 'contracttoprogramrelationlist',
        loadComponent: () => import('./contractToProgramRelationList/contractToProgramRelationList.component').then(m => m.ContractToProgramRelationList)
      },
      {
        path: 'contracttoprogramrelationprogramcode',
        loadComponent: () => import('./contractToProgramRelationProgramCode/contractToProgramRelationProgramCode.component').then(m => m.ContractToProgramRelationProgramCode)
      }
    ]
  }
];

export const ContractToProgramRelationRoutes = applyUnsavedChangesGuard(routes);
