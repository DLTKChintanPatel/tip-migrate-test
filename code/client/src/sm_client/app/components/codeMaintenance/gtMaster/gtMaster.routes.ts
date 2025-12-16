import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./gtMaster.component').then(m => m.GtMasterComponent),
    children: [
      {
        path: '',
        redirectTo: 'gtmastergridview',
        pathMatch: 'full'
      },
      {
        path: 'gtmastergridview',
        loadComponent: () => import('./gtMasterGridview/gtMasterGridview.component').then(m => m.GtMasterGridViewComponent)
      },
      {
        path: 'gtmasteridentification',
        loadComponent: () => import('./gtMasterIdentification/gtMasterIdentification.component').then(m => m.GtMasterIdentificationComponent)
      },
      {
        path: 'gtmasterpropertyrecord',
        loadComponent: () => import('./gtMasterPropertyRecord/gtMasterPropertyRecord.component').then(m => m.GtMasterPropertyRecordComponent)
      },
      {
        path: 'gtmasterteststation',
        loadComponent: () => import('./gtMasterTestStation/gtMasterTestStation.component').then(m => m.GtMasterTestStationComponent)
      },
      {
        path: 'gtmastercalibration',
        loadComponent: () => import('./gtMasterCalibration/gtMasterCalibration.component').then(m => m.GtMasterCalibrationComponent)
      },
      {
        path: 'gtmasterstandardtoolnumberrelation',
        loadComponent: () => import('./gtMasterStandardToolNumberRelation/gtMasterStandardToolNumberRelation.component').then(m => m.GtMasterStandardToolNumberRelationComponent)
      },
      {
        path: 'gtmasterpreventivemaintenance',
        loadComponent: () => import('./gtMasterPreventiveMaintenance/gtMasterPreventiveMaintenance.component').then(m => m.GtMasterPreventiveMaintenanceComponent)
      },
      {
        path: 'gtmastertoolstatus',
        loadComponent: () => import('./gtMasterToolStatus/gtMasterToolStatus.component').then(m => m.GtMasterToolStatusComponent)
      },
      {
        path: 'gtmastertoolusage',
        loadComponent: () => import('./gtMasterToolUsage/gtMasterToolUsage.component').then(m => m.GtMasterToolUsageComponent)
      },
      {
        path: 'gtmasterviewtransaction',
        loadComponent: () => import('./gtMasterViewTransaction/gtMasterViewTransaction.component').then(m => m.GtMasterViewTransactionComponent)
      },
      {
        path: 'gtmasterrevisionhistory',
        loadComponent: () => import('./gtMasterRevisionHistory/gtMasterRevisionHistory.component').then(m => m.GtMasterRevisionHistoryComponent)
      },
      {
        path: 'gtmasterstockroomlocation',
        loadComponent: () => import('./gtMasterStockRoomLocation/gtMasterStockRoomLocation.component').then(m => m.GtMasterStockRoomLocationComponent)
      }
    ]
  }
];

export const gtMasterRoute = applyUnsavedChangesGuard(routes);