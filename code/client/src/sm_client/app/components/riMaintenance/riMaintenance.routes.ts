import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./riMaintenance.component').then(m => m.RiMaintenanceComponent),
    children: [
      {
        path: '',
        redirectTo: 'rimaintenancelist',
        pathMatch: 'full'
      },
      {
        path: 'rimaintenancelist',
        loadComponent: () => import('./riMaintenanceList/riMaintenanceList.component').then(m => m.RiMaintenanceList)
      },
      {
        path: 'rimaintenanceidentification',
        loadComponent: () => import('./riMaintenanceIdentification/riMaintenanceIdentification.component').then(m => m.RiMaintenanceIdentification)
      },
      {
        path: 'rimaintenancedatedetail',
        loadComponent: () => import('./riMaintenanceDateDetail/riMaintenanceDateDetail.component').then(m => m.RiMaintenanceDateDetail)
      },
      {
        path: 'rimaintenanceclausecode',
        loadComponent: () => import('./riMaintenanceClauseCode/riMaintenanceClauseCode.component').then(m => m.RiMaintenanceClauseCodeComponent)
      },
      {
        path: 'rimaintenancetraceablecodes',
        loadComponent: () => import('./riMaintenanceTraceableCodes/riMaintenanceTraceableCodes.component').then(m => m.ReceivingInspectionTraceableCodes)
      }
    ]
  }
];

export const riMaintenanceRoute = applyUnsavedChangesGuard(routes);
