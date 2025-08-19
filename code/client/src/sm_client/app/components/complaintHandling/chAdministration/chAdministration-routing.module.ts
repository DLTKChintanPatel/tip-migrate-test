import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

/**
 * CH Administration Router configuration
 * 
 * Converted from UI-Router states - Administration section
 * 
 * Child route modules:
 * - Reports (6 routes)
 * - Module Setup (Process Report Type - 5 routes)
 * - Type Management (26 routes)  
 * - Letter Type (5 routes)
 * - General (Void Complaint - 4 routes)
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    redirectTo: 'reports',
    pathMatch: 'full'
  },
  {
    path: 'reports',
    loadChildren: () => import('./chReports/chReports-routing.module').then(m => m.ChReportsRoutingModule)
  },
  {
    path: 'module-setup',
    children: [
      {
        path: '',
        redirectTo: 'process-report-type',
        pathMatch: 'full'
      },
      {
        path: 'process-report-type',
        loadChildren: () => import('./chModuleSetup/chProcessReportType/chProcessReportType-routing.module').then(m => m.ChProcessReportTypeRoutingModule)
      },
      {
        path: 'type',
        loadChildren: () => import('./chModuleSetup/chType/chType-routing.module').then(m => m.ChTypeRoutingModule)
      },
      {
        path: 'letter-type',
        loadChildren: () => import('./chModuleSetup/chLetterType/chLetterType-routing.module').then(m => m.ChLetterTypeRoutingModule)
      }
    ]
  },
  {
    path: 'general',
    children: [
      {
        path: '',
        redirectTo: 'void-complaint',
        pathMatch: 'full'
      },
      {
        path: 'void-complaint',
        loadChildren: () => import('./chGeneral/chVoidComplaint/chVoidComplaint-routing.module').then(m => m.ChVoidComplaintRoutingModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ChAdministrationRoutingModule {
  
  constructor() {
    // console.log('ChAdministration Angular Router configured - 40+ administration routes migrated from UI-Router');
  }
}