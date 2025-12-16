import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./gtType.component').then(m => m.GtType),
    children: [
      {
        path: '',
        redirectTo: 'gttypelist',
        pathMatch: 'full'
      },
      {
        path: 'gttypelist',
        loadComponent: () => import('./gtTypeList/gtTypeList.component').then(m => m.GtTypeList)
      },
      {
        path: 'gttypeactivation',
        loadComponent: () => import('./gtTypeActivation/gtTypeActivation.component').then(m => m.GtTypeActivation)
      },
      {
        path: 'gttypeintegration',
        loadComponent: () => import('./gtTypeIntegration/gtTypeIntegration.component').then(m => m.GtTypeIntegration)
      },
      {
        path: 'gttypeescalation',
        loadComponent: () => import('./gtTypeEscalation/gtTypeEscalation.component').then(m => m.GtTypeEscalation)
      },
      {
        path: 'gttypecalibration',
        loadComponent: () => import('./gtTypeCalibration/gtTypeCalibration.component').then(m => m.GtTypeCalibration)
      },
      {
        path: 'gttypevalidation',
        loadComponent: () => import('./gtTypeValidation/gtTypeValidation.component').then(m => m.GtTypeValidation)
      },
      {
        path: 'gttypecomments',
        loadComponent: () => import('./gtTypeComments/gtTypeComments.component').then(m => m.GtTypeComments)
      },
      {
        path: 'gttypehistory',
        loadComponent: () => import('./gtTypeHistory/gtTypeHistory.component').then(m => m.GtTypeHistory)
      },
      {
        path: 'gttypeuiconfig',
        loadComponent: () => import('./gtTypeUiConfig/gtTypeUiConfig.component').then(m => m.GtTypeUiConfigComponent),
        children: [
          {
            path: '',
            redirectTo: 'identification',
            pathMatch: 'full'
          },
          {
            path: 'identification',
            loadComponent: () => import('src/sm_client/app/components/codeMaintenance/gtMaster/gtMasterIdentification/gtMasterIdentification.component').then(m => m.GtMasterIdentificationComponent)
          },
          {
            path: 'propertyrecord',
            loadComponent: () => import('src/sm_client/app/components/codeMaintenance/gtMaster/gtMasterPropertyRecord/gtMasterPropertyRecord.component').then(m => m.GtMasterPropertyRecordComponent)
          },
          {
            path: 'calibration',
            loadComponent: () => import('src/sm_client/app/components/codeMaintenance/gtMaster/gtMasterCalibration/gtMasterCalibration.component').then(m => m.GtMasterCalibrationComponent)
          },
          {
            path: 'toolstatus',
            loadComponent: () => import('src/sm_client/app/components/codeMaintenance/gtMaster/gtMasterToolStatus/gtMasterToolStatus.component').then(m => m.GtMasterToolStatusComponent)
          }
        ]
      }
    ]
  }
];

export const gtTypeRoute = applyUnsavedChangesGuard(routes);