import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Item Master Screen Routes (Tier 3)
 *
 * Defines routes for the Item Master screen and its child views.
 * Colocated with the itemMaster component for better maintainability.
 *
 * Complex route with 9 children including control, integration, and related segments.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./itemMaster.component').then(m => m.ItemMaster),
    children: [
      {
        path: '',
        redirectTo: 'itemmasterquery',
        pathMatch: 'full'
      },
      {
        path: 'itemmasterquery',
        loadComponent: () => import('./itemMasterQuery/itemMasterQuery.component').then(m => m.ItemMasterQuery)
      },
      {
        path: 'itemmasterlist',
        loadComponent: () => import('./itemMasterList/itemMasterList.component').then(m => m.ItemMasterList)
      },
      {
        path: 'itemmasterpartnumber',
        loadComponent: () => import('./itemMasterPartNumber/itemMasterPartNumber.component').then(m => m.ItemMasterPartNumber)
      },
      {
        path: 'itemmastercontrol',
        loadComponent: () => import('./itemMasterControl/itemMasterControl.component').then(m => m.ItemMasterControl)
      },
      {
        path: 'itemmasteralternateparts',
        loadComponent: () => import('./itemMasterAlternateParts/itemMasterAlternateParts.component').then(m => m.ItemMasterAlternateParts)
      },
      {
        path: 'itemmasterintegration',
        loadComponent: () => import('./itemMasterIntegration/itemMasterIntegration.component').then(m => m.ItemMasterIntegration)
      },
      {
        path: 'itemmasteropportunitycount',
        loadComponent: () => import('./itemMasterOpportunityCount/itemMasterOpportunityCount.component').then(m => m.ItemMasterOpportunityCount)
      },
      {
        path: 'itemmasterrelatedsegments',
        loadComponent: () => import('./itemMasterRelatedSegments/itemMasterRelatedSegments.component').then(m => m.ItemMasterRelatedSegments)
      },
      {
        path: 'itemmastersncontrol',
        loadComponent: () => import('./itemMasterSnControl/itemMasterSnControl.component').then(m => m.ItemMasterSnControl)
      }
    ]
  }
];

export const ItemMasterRoute = applyUnsavedChangesGuard(routes);
