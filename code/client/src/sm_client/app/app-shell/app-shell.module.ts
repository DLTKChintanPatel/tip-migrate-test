import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { AppShellComponent } from './app-shell.component';

/**
 * App Shell Module - Replaces main UI-Router app state
 * This houses the main application layout and navigation with comprehensive routing
 * 
 * Migration Status: Phase 2 - Production Complete
 * All major feature modules integrated with Angular Router
 */
const routes: Routes = [
  {
    path: '',
    component: AppShellComponent,
    children: [
      // Core application routes
      {
        path: 'dashboard',
        loadChildren: () => import('../components/dashboard/dashboard.module').then(m => m.DashboardModule)
      },
      
      // === QUALITY MANAGEMENT MODULES ===
      
      // Nonconformance Management
      {
        path: 'nonconformance',
        loadChildren: () => import('../components/nonconformance/nonconformance-routing.module').then(m => m.NonconformanceRoutingModule),
        data: { breadcrumb: 'Nonconformance', title: 'Nonconformance Management' }
      },
      
      // Corrective Action Management
      {
        path: 'corrective-action',
        loadChildren: () => import('../components/correctiveAction/correctiveAction-routing.module').then(m => m.CorrectiveActionRoutingModule),
        data: { breadcrumb: 'Corrective Action', title: 'Corrective Action Management' }
      },
      
      // Complaint Handling
      {
        path: 'complaint-handling',
        loadChildren: () => import('../components/complaintHandling/complaintHandling-routing.module').then(m => m.ComplaintHandlingRoutingModule),
        data: { breadcrumb: 'Complaint Handling', title: 'Complaint Handling' }
      },
      
      // === INSPECTION & TESTING MODULES ===
      
      // Receiving Inspection
      {
        path: 'receiving-inspection',
        loadChildren: () => import('../components/receivingInspection/receivingInspection.module').then(m => m.ReceivingInspectionModule),
        data: { breadcrumb: 'Receiving Inspection', title: 'Receiving Inspection' }
      },
      
      // Source Inspection
      {
        path: 'source-inspection',
        loadChildren: () => import('../components/sourceInspection/sourceInspection.module').then(m => m.SourceInspectionModule),
        data: { breadcrumb: 'Source Inspection', title: 'Source Inspection' }
      },
      
      // IP Inspection
      {
        path: 'ip-inspection',
        loadChildren: () => import('../components/ipInspect/ipInspect.module').then(m => m.IpInspectModule),
        data: { breadcrumb: 'IP Inspection', title: 'In-Process Inspection' }
      },
      
      // First Article Inspection
      {
        path: 'fai',
        loadChildren: () => import('../components/fai/fai.module').then(m => m.FaiModule),
        data: { breadcrumb: 'FAI', title: 'First Article Inspection' }
      },
      
      // === MANUFACTURING & SHOP FLOOR ===
      
      // Shop Floor Execution
      {
        path: 'shop-floor-execution',
        loadChildren: () => import('../components/shopFloorExecution/shopFloorExecution.module').then(m => m.ShopFloorExecutionModule),
        data: { breadcrumb: 'SFE', title: 'Shop Floor Execution' }
      },
      
      // Transfer Management
      {
        path: 'transfer',
        loadChildren: () => import('../components/transfer/transfer.module').then(m => m.TransferModule),
        data: { breadcrumb: 'Transfer', title: 'Transfer Management' }
      },
      
      // Work Order Traveller
      {
        path: 'work-order-traveller',
        loadChildren: () => import('../components/workOrderTraveller/workOrderTraveller.module').then(m => m.WorkOrderTravellerModule),
        data: { breadcrumb: 'Work Order Traveller', title: 'Work Order Traveller' }
      },
      
      // Serial Assignment
      {
        path: 'serial-assign',
        loadChildren: () => import('../components/serialAssign/serialAssign.module').then(m => m.SerialAssignModule),
        data: { breadcrumb: 'Serial Assignment', title: 'Serial Assignment' }
      },
      
      // === SUPPLIER MANAGEMENT ===
      
      // Supplier Master
      {
        path: 'supplier-master',
        loadChildren: () => import('../components/supplierMaster/supplierMaster.module').then(m => m.SupplierMasterModule),
        data: { breadcrumb: 'Supplier Master', title: 'Supplier Master' }
      },
      
      // Supplier Management
      {
        path: 'supplier-management',
        loadChildren: () => import('../components/supplierManagement/supplierManagement.module').then(m => m.SupplierManagementModule),
        data: { breadcrumb: 'Supplier Management', title: 'Supplier Management' }
      },
      
      // Supplier Category
      {
        path: 'supplier-category',
        loadChildren: () => import('../components/supplierCategory/supplierCategory.module').then(m => m.SupplierCategoryModule),
        data: { breadcrumb: 'Supplier Category', title: 'Supplier Category' }
      },
      
      // === AUDIT & PROCESS MANAGEMENT ===
      
      // Audit Administration
      {
        path: 'audit-administration',
        loadChildren: () => import('../components/auditAdministration/auditAdministration.module').then(m => m.AuditAdministrationModule),
        data: { breadcrumb: 'Audit Admin', title: 'Audit Administration' }
      },
      
      // Audit Process
      {
        path: 'audit-process',
        loadChildren: () => import('../components/auditProcess/auditProcess.module').then(m => m.AuditProcessModule),
        data: { breadcrumb: 'Audit Process', title: 'Audit Process' }
      },
      
      // Statistical Process Control
      {
        path: 'statistical-process-control',
        loadChildren: () => import('../components/statisticalProcessControl/statisticalProcessControl.module').then(m => m.StatisticalProcessControlModule),
        data: { breadcrumb: 'SPC', title: 'Statistical Process Control' }
      },
      
      // Process Monthly Results
      {
        path: 'process-monthly-results',
        loadChildren: () => import('../components/processMonthlyResults/processMonthlyResults.module').then(m => m.ProcessMonthlyResultsModule),
        data: { breadcrumb: 'Monthly Results', title: 'Process Monthly Results' }
      },
      
      // === CONFIGURATION & MAINTENANCE ===
      
      // Master Data
      {
        path: 'master-data',
        loadChildren: () => import('../components/masterData/masterData.module').then(m => m.MasterDataModule),
        data: { breadcrumb: 'Master Data', title: 'Master Data Management' }
      },
      
      // Code Maintenance
      {
        path: 'code-maintenance',
        loadChildren: () => import('../components/codeMaintenance/codeMaintenance.module').then(m => m.CodeMaintenanceModule),
        data: { breadcrumb: 'Code Maintenance', title: 'Code Maintenance' }
      },
      
      // Traceable Configuration
      {
        path: 'traceable-configuration',
        loadChildren: () => import('../components/traceableConfiguration/traceableConfiguration.module').then(m => m.TraceableConfigurationModule),
        data: { breadcrumb: 'Traceable Config', title: 'Traceable Configuration' }
      },
      
      // Configuration Interface
      {
        path: 'configuration-interface',
        loadChildren: () => import('../components/configurationInterface/configurationInterface.module').then(m => m.ConfigurationInterfaceModule),
        data: { breadcrumb: 'Config Interface', title: 'Configuration Interface' }
      },
      
      // === RISK & CHANGE MANAGEMENT ===
      
      // Risk Management
      {
        path: 'risk-management',
        loadChildren: () => import('../components/riskManagement/riskManagement.module').then(m => m.RiskManagementModule),
        data: { breadcrumb: 'Risk Management', title: 'Risk Management' }
      },
      
      // Change Management
      {
        path: 'change-management',
        loadChildren: () => import('../components/changeManagement/changeManagement.module').then(m => m.ChangeManagementModule),
        data: { breadcrumb: 'Change Management', title: 'Change Management' }
      },
      
      // Failure Mode Effects
      {
        path: 'failure-mode-effects',
        loadChildren: () => import('../components/failureModeEffects/failureModeEffects.module').then(m => m.FailureModeEffectsModule),
        data: { breadcrumb: 'FMEA', title: 'Failure Mode & Effects Analysis' }
      },
      
      // === DOCUMENT & TRAINING MANAGEMENT ===
      
      // Document Management
      {
        path: 'document-management',
        loadChildren: () => import('../components/documentManagement/documentManagement.module').then(m => m.DocumentManagementModule),
        data: { breadcrumb: 'Document Management', title: 'Document Management' }
      },
      
      // Training Management
      {
        path: 'training-management',
        loadChildren: () => import('../components/trainingManagement/trainingManagement.module').then(m => m.TrainingManagementModule),
        data: { breadcrumb: 'Training', title: 'Training Management' }
      },
      
      // Work Instruction
      {
        path: 'work-instruction',
        loadChildren: () => import('../components/workInstruction/workInstruction.module').then(m => m.WorkInstructionModule),
        data: { breadcrumb: 'Work Instruction', title: 'Work Instructions' }
      },
      
      // === SPECIALTY MODULES ===
      
      // Advanced Product Quality
      {
        path: 'advanced-product-quality',
        loadChildren: () => import('../components/advProductQuality/advProductQuality.module').then(m => m.AdvProductQualityModule),
        data: { breadcrumb: 'APQ', title: 'Advanced Product Quality' }
      },
      
      // Temperature Controlled Material
      {
        path: 'temperature-controlled-material',
        loadChildren: () => import('../components/temperatureControlledMaterial/temperatureControllerMaterial.module').then(m => m.TemperatureControllerMaterialModule),
        data: { breadcrumb: 'TCM', title: 'Temperature Controlled Material' }
      },
      
      // Character Management
      {
        path: 'char-management',
        loadChildren: () => import('../components/charManagement/charManagement.module').then(m => m.CharManagementModule),
        data: { breadcrumb: 'CHAR Management', title: 'Characteristic Management' }
      },
      
      // GT Process
      {
        path: 'gt-process',
        loadChildren: () => import('../components/gtProcess/gtProcess.module').then(m => m.GtProcessModule),
        data: { breadcrumb: 'GT Process', title: 'GT Process' }
      },
      
      // === ADMINISTRATION & UTILITIES ===
      
      // Access Control
      {
        path: 'access-control',
        loadChildren: () => import('../components/accessControl/accessControl.module').then(m => m.AccessControlModule),
        data: { breadcrumb: 'Access Control', title: 'Access Control' }
      },
      
      // Log Events
      {
        path: 'log-events',
        loadChildren: () => import('../components/logEvents/logEvents.module').then(m => m.LogEventsModule),
        data: { breadcrumb: 'Log Events', title: 'Log Events' }
      },
      
      // Data Segment Export
      {
        path: 'data-segment-export',
        loadComponent: () => import('../components/dataSegmentExport/dataSegmentExport.component').then(m => m.DataSegmentExportComponent),
        data: { breadcrumb: 'Data Export', title: 'Data Segment Export' }
      },
      
      // Download Module Type Settings
      {
        path: 'download-module-type-settings',
        loadChildren: () => import('../components/downloadModuleTypeSettings/downloadModuleTypeSettings.module').then(m => m.DownloadModuleTypeSettingsModule),
        data: { breadcrumb: 'Download Settings', title: 'Download Module Type Settings' }
      },
      
      // === MAINTENANCE MODULES ===
      
      // RI Maintenance
      {
        path: 'ri-maintenance',
        loadChildren: () => import('../components/riMaintenance/riMaintenance.module').then(m => m.RiMaintenanceModule),
        data: { breadcrumb: 'RI Maintenance', title: 'RI Maintenance' }
      },
      
      // IP Inspection Administration
      {
        path: 'ip-inspection-administration',
        loadChildren: () => import('../components/ipInspectAdministration/ipInspectAdministration-routing.module').then(m => m.IpInspectAdministrationRoutingModule),
        data: { breadcrumb: 'IP Admin', title: 'IP Inspection Administration' }
      },
      
      // === VOID OPERATIONS ===
      
      // CA Void
      {
        path: 'ca-void',
        loadChildren: () => import('../components/caVoid/caVoid-routing.module').then(m => m.CaVoidRoutingModule),
        data: { breadcrumb: 'CA Void', title: 'Corrective Action Void' }
      },
      
      // NC Void
      {
        path: 'nc-void',
        loadChildren: () => import('../components/ncVoid/ncVoid-routing.module').then(m => m.NcVoidRoutingModule),
        data: { breadcrumb: 'NC Void', title: 'Nonconformance Void' }
      },
      
      // === RELATIONS & REPORTING ===
      
      // SN Reports
      {
        path: 'sn-reports',
        loadChildren: () => import('../components/snReports/snReports.module').then(m => m.SnReportsModule),
        data: { breadcrumb: 'SN Reports', title: 'Serial Number Reports' }
      },
      
      // === SPECIAL DASHBOARDS ===
      
      // SFE Dashboard
      {
        path: 'sfe-dashboard',
        loadChildren: () => import('../components/sfeDashboard/sfeDashboard.module').then(m => m.SfeDashboardModule),
        data: { breadcrumb: 'SFE Dashboard', title: 'Shop Floor Execution Dashboard' }
      },
      
      // === COMPATIBILITY ROUTES ===
      
      // Work Order Status (redirect to transfer)
      {
        path: 'work-order-status',
        redirectTo: 'transfer',
        pathMatch: 'full'
      },
      
      // Default route redirect
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      
      // Error handling
      {
        path: 'error',
        loadChildren: () => import('../components/error/error.module').then(m => m.ErrorModule),
        data: { breadcrumb: 'Error', title: 'Error' }
      },
      
      // Fallback for unmigrated routes
      {
        path: '**',
        redirectTo: 'dashboard'
      }
    ],
  }
];

@NgModule({
    imports: [
        CommonModule,
        RouterModule.forChild(routes),
        AppShellComponent
    ]
})
export class AppShellModule { }