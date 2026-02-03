import { Routes } from '@angular/router';

export const SourceInspectionRoute: Routes = [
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
