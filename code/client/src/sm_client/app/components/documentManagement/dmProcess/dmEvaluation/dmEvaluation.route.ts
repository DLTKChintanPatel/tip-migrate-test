// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const dmEvaluationRoute: Routes = [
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
