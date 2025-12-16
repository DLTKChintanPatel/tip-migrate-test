import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

/**
 * Source Inspection Routes
 *
 * Routing for source inspection management including:
 * - Inspection identification
 * - Inspection listing
 * - Inspection creation
 * - Results entry and viewing
 * - Nonconformance criteria selection
 *
 * Route structure:
 * - Identification: Source inspection identification
 * - List: Source inspection listing
 * - Create: Create new source inspection
 * - Results: Source inspection results
 * - NC Criteria Select: Nonconformance criteria selection
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./sourceInspection.component').then(m => m.SourceInspectionComponent),
    children: [
      // Source Identification
      {
        path: 'sourceidentification',
        loadComponent: () => import('./sourceIdentification/sourceIdentification.component').then(m => m.SourceIdentificationComponent)
      },

      // Source List
      {
        path: 'sourcelist',
        loadComponent: () => import('./sourceList/sourceList.component').then(m => m.SourceListComponent)
      },

      // Source Create
      {
        path: 'sourcecreate',
        loadComponent: () => import('./sourceCreate/sourceCreate.component').then(m => m.SourceCreateComponent)
      },

      // Source Results
      {
        path: 'sourceresults',
        loadComponent: () => import('./sourceResults/sourceResults.component').then(m => m.SourceResultsComponent)
      },

      // Source NC Criteria Select
      {
        path: 'sourcenccriteriaselect',
        loadComponent: () => import('./sourceNcCriteriaSelect/sourceNcCriteriaSelect.component').then(m => m.SourceNcCriteriaSelectComponent)
      }
    ]
  }
];

export const SourceInspectionRoute = applyUnsavedChangesGuard(routes);
