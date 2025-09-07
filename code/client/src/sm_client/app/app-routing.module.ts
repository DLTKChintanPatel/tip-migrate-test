import { Routes } from '@angular/router';
import { AuthGuard, AuthChildGuard } from './services/auth.guard';
import { ModuleAccessGuard } from './services/module-access.guard';

/**
 * Main Angular Router configuration - Angular 20 Optimized
 * Migrated from NgModule to standalone configuration with Component Input Binding
 * 
 * Migration Status: Phase 2 - Angular 20 Optimization
 * Features: withComponentInputBinding(), functional guards, loadComponent for standalone components
 */
export const routes: Routes = [
  // Start with basic route structure
  { 
    path: '', 
    redirectTo: '/app', 
    pathMatch: 'full'
  },
  
  // Error route at root level (optimized for standalone component)
  {
    path: 'error',
    loadComponent: () => import('./components/error/error.component').then(m => m.ErrorComponent)
  },
  
  // Main app route will be the container for all feature routes (optimized for standalone component)
  {
    path: 'app',
    loadComponent: () => import('./app-shell/app-shell.component').then(m => m.AppShellComponent),
    canActivate: [AuthGuard],
    canActivateChild: [AuthChildGuard, ModuleAccessGuard],
    children: [
      // Feature routes will be added here as modules are migrated
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'nonconformance',
        loadChildren: () => import('./components/nonconformance/nonconformance-routing.module').then(m => m.routes)
      },
      {
        path: 'corrective-action', 
        loadChildren: () => import('./components/correctiveAction/correctiveAction-routing.module').then(m => m.routes)
      },
      {
        path: 'complaint-handling',
        loadChildren: () => import('./components/complaintHandling/complaintHandling-routing.module').then(m => m.routes)
      },
      {
        path: 'document-management',
        loadChildren: () => import('./components/documentManagement/documentManagement-routing.module').then(m => m.routes)
      },
      {
        path: 'master-data',
        loadChildren: () => import('./components/masterData/masterData-routing.module').then(m => m.routes)
      },
      {
        path: 'traceable-configuration',
        loadChildren: () => import('./components/traceableConfiguration/traceableConfiguration-routing.module').then(m => m.routes)
      },
      {
        path: 'work-instruction',
        loadChildren: () => import('./components/workInstruction/workInstruction-routing.module').then(m => m.routes)
      },
      {
        path: 'ca-void',
        loadChildren: () => import('./components/caVoid/caVoid-routing.module').then(m => m.routes)
      },
      {
        path: 'nc-void',
        loadChildren: () => import('./components/ncVoid/ncVoid-routing.module').then(m => m.routes)
      },
      {
        path: 'advanced-product-quality',
        loadComponent: () => import('./components/advProductQuality/advProductQuality.component').then(m => m.AdvProductQualityComponent)
      },
      {
        path: 'audit-management',
        loadComponent: () => import('./components/auditAdministration/auditAdministration.component').then(m => m.AuditAdministrationComponent)
      },
      {
        path: 'change-management',
        loadComponent: () => import('./components/changeManagement/changeManagement.component').then(m => m.ChangeManagementComponent)
      },
      {
        path: 'code-maintenance',
        loadComponent: () => import('./components/codeMaintenance/codeMaintenance.component').then(m => m.CodeMaintenanceComponent)
      },
      {
        path: 'failure-mode-effects',
        loadComponent: () => import('./components/failureModeEffects/failureModeEffects.component').then(m => m.FailureModeEffectsComponent)
      },
      {
        path: 'gage-tool',
        loadComponent: () => import('./components/gtProcess/gtProcess.component').then(m => m.GtProcess)
      },
      {
        path: 'audit-process',
        loadComponent: () => import('./components/auditProcess/auditProcess.component').then(m => m.AuditProcessComponent)
      },
      {
        path: 'characteristic-management',
        loadComponent: () => import('./components/charManagement/charManagement.component').then(m => m.CharManagement)
      },
      {
        path: 'configuration-interface',
        loadComponent: () => import('./components/configurationInterface/configurationInterface.component').then(m => m.ConfigurationInterfaceComponent)
      },
      {
        path: 'data-segment-export',
        loadComponent: () => import('./components/dataSegmentExport/dataSegmentExport.component').then(m => m.DataSegmentExportComponent)
      },
      {
        path: 'document-viewer',
        loadComponent: () => import('./components/documentViewer/documentViewer.component').then(m => m.DocumentViewer)
      },
      {
        path: 'fai',
        loadComponent: () => import('./components/fai/fai.component').then(m => m.FaiComponent)
      },
      {
        path: 'gt-process',
        loadComponent: () => import('./components/gtProcess/gtProcess.component').then(m => m.GtProcess)
      },
      {
        path: 'ip-inspection',
        loadComponent: () => import('./components/ipInspect/ipInspect.component').then(m => m.IpInspectComponent)
      },
      {
        path: 'ip-inspection-administration',
        loadChildren: () => import('./components/ipInspectAdministration/ipInspectAdministration-routing.module').then(m => m.routes)
      },
      {
        path: 'log-events',
        loadComponent: () => import('./components/logEvents/logEvents.component').then(m => m.LogEvents)
      },
      {
        path: 'process-monthly-results',
        loadComponent: () => import('./components/processMonthlyResults/processMonthlyResults.component').then(m => m.ProcessMonthlyResults)
      },
      {
        path: 'process-common-relation',
        loadComponent: () => import('./components/processToCommonRelation/processToCommonRelation.component').then(m => m.ProcessToCommonRelation)
      },
      {
        path: 'operation-common-relation',
        loadComponent: () => import('./components/operationToCommonRelation/operationToCommonRelation.component').then(m => m.OperationToCommonRelation)
      },
      {
        path: 'part-group-common-relation',
        loadComponent: () => import('./components/partGroupToCommonRelation/partGroupToCommonRelation.component').then(m => m.PartGroupToCommonRelation)
      },
      {
        path: 'receiving-inspection',
        loadComponent: () => import('./components/receivingInspection/receivingInspection.component').then(m => m.ReceivingInspection)
      },
      {
        path: 'ri-maintenance',
        loadComponent: () => import('./components/riMaintenance/riMaintenance.component').then(m => m.RiMaintenanceComponent)
      },
      {
        path: 'risk-management',
        loadComponent: () => import('./components/riskManagement/riskManagement.component').then(m => m.RiskManagementComponent)
      },
      {
        path: 'serial-assign',
        loadComponent: () => import('./components/serialAssign/serialAssign.component').then(m => m.SerialAssignComponent)
      },
      {
        path: 'sfe-dashboard',
        loadComponent: () => import('./components/sfeDashboard/sfeDashboard.component').then(m => m.SfeDashboard)
      },
      {
        path: 'shop-floor-execution',
        loadComponent: () => import('./components/shopFloorExecution/shopFloorExecution.component').then(m => m.ShopFloorExecutionComponent)
      },
      {
        path: 'sn-reports',
        loadComponent: () => import('./components/snReports/snReports.component').then(m => m.SnReports)
      },
      {
        path: 'source-inspection',
        loadComponent: () => import('./components/sourceInspection/sourceInspection.component').then(m => m.SourceInspectionComponent)
      },
      {
        path: 'statistical-process-control',
        loadComponent: () => import('./components/statisticalProcessControl/statisticalProcessControl.component').then(m => m.StatisticalProcessControlComponent)
      },
      {
        path: 'supplier-category',
        loadComponent: () => import('./components/supplierCategory/supplierCategory.component').then(m => m.SupplierCategoryComponent)
      },
      {
        path: 'supplier-management',
        loadComponent: () => import('./components/supplierManagement/supplierManagement.component').then(m => m.SupplierManagementComponent)
      },
      {
        path: 'supplier-master',
        loadComponent: () => import('./components/supplierMaster/supplierMaster.component').then(m => m.SupplierMasterComponent)
      },
      {
        path: 'training-management',
        loadComponent: () => import('./components/trainingManagement/trainingManagement.component').then(m => m.TrainingManagementComponent)
      },
      {
        path: 'transfer',
        loadComponent: () => import('./components/transfer/transfer.component').then(m => m.TransferComponent)
      },
      {
        path: 'work-order-traveller',
        loadComponent: () => import('./components/workOrderTraveller/workOrderTraveller.component').then(m => m.WorkOrderTraveller)
      },
      {
        path: 'access-control',
        loadComponent: () => import('./components/accessControl/accessControl.component').then(m => m.AccessControlComponent),
        children: [
          {
            path: 'login-id',
            loadComponent: () => import('./components/accessControl/loginId/loginId.component').then(m => m.LoginIdComponent),
            children: [
              {
                path: 'query',
                loadComponent: () => import('./components/accessControl/loginId/loginIdQuery/loginIdQuery.component').then(m => m.LoginIdQueryComponent)
              },
              {
                path: '',
                redirectTo: 'query',
                pathMatch: 'full'
              }
            ]
          }
        ]
      }
    ]
  },
  
  // Fallback route for unmigrated UI-Router routes
  // This will be removed once migration is complete
  {
    path: '**',
    redirectTo: '/app'
  }
];

// Angular 20 Configuration moved to app.config.ts with provideRouter()
// This module is now a routes export for the standalone application configuration