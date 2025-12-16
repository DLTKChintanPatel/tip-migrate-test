import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';
import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./statisticalProcessControl.component').then(m => m.StatisticalProcessControlComponent),
    children: [
      {
        path: 'spcparameters',
        loadComponent: () => import('./spcAdministration/spcModuleSetup/spcParameters/spcParameters.component').then(m => m.SpcParameters),
        children: [
          {
            path: 'spcparametersgeneral',
            loadComponent: () => import('./spcAdministration/spcModuleSetup/spcParameters/spcParametersGeneral/spcParametersGeneral.component').then(m => m.SpcParametersGeneral)
          },
          {
            path: 'spcparameterscontrol',
            loadComponent: () => import('./spcAdministration/spcModuleSetup/spcParameters/spcParametersControl/spcParametersControl.component').then(m => m.SpcParametersControl)
          },
          {
            path: 'spcparameterscomments',
            loadComponent: () => import('./spcAdministration/spcModuleSetup/spcParameters/spcParametersComments/spcParametersComments.component').then(m => m.SpcParametersComments)
          },
          {
            path: 'spcparametersrevisionhistory',
            loadComponent: () => import('./spcAdministration/spcModuleSetup/spcParameters/spcParametersRevisionHistory/spcParametersRevisionHistory.component').then(m => m.SpcParametersRevisionHistory)
          }
        ]
      },
      {
        path: 'spcpastresults',
        loadComponent: () => import('./spcProcess/spcPastResults/spcPastResults.component').then(m => m.SpcPastResultsComponent),
        children: [
          {
            path: 'spcpastresultsquery',
            loadComponent: () => import('./spcProcess/spcPastResults/spcPastResultsQuery/spcPastResultsQuery.component').then(m => m.SpcPastResultsQueryComponent)
          },
          {
            path: 'spcpastresultslist',
            loadComponent: () => import('./spcProcess/spcPastResults/spcPastResultsList/spcPastResultsList.component').then(m => m.SpcPastResultsListComponent)
          },
          {
            path: 'spcpastresultsdetails',
            loadComponent: () => import('./spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetails.component').then(m => m.SpcPastResultsDetailsComponent)
          }
        ]
      }
    ]
  }
];

export const StatisticalProcessControlRoute = applyUnsavedChangesGuard(routes);
