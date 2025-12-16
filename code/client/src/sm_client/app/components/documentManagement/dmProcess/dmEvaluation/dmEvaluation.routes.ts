import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./dmEvaluation.component').then(m => m.DmEvaluationComponent),
    children: [
      {
        path: '',
        redirectTo: 'dmparentdocument',
        pathMatch: 'full'
      },
      {
        path: 'dmparentdocument',
        loadComponent: () => import('./dmParentDocument/dmParentDocument.component').then(m => m.DmParentDocumentComponent)
      },
      {
        path: 'dmassociatedchilddocument',
        loadComponent: () => import('./dmAssociatedChildDocument/dmAssociatedChildDocument.component').then(m => m.DmAssociatedChildDocument)
      },
      {
        path: 'dmassociatedcustomers',
        loadComponent: () => import('./dmAssociatedCustomers/dmAssociatedCustomers.component').then(m => m.DmAssociatedCustomers)
      },
      {
        path: 'dmassociatedpartnumbers',
        loadComponent: () => import('./dmAssociatedPartNumbers/dmAssociatedPartNumbers.component').then(m => m.DmAssociatedPartNumbers)
      },
      {
        path: 'dmassociatedsuppliers',
        loadComponent: () => import('./dmAssociatedSuppliers/dmAssociatedSuppliers.component').then(m => m.DmAssociatedSuppliers)
      },
      {
        path: 'dmsecondarydocument',
        loadComponent: () => import('./dmSecondaryDocument/dmSecondaryDocument.component').then(m => m.DmSecondaryDocumentComponent)
      }
    ]
  }
];

export const dmEvaluationRoute = applyUnsavedChangesGuard(routes);
