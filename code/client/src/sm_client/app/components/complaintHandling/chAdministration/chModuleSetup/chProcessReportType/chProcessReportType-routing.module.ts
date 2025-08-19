import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ChProcessReportTypeComponent } from './chProcessReportType.component';
import { ChProcessReportTypeGeneral } from './chProcessReportTypeGeneral/chProcessReportTypeGeneral.component';
import { ChProcessReportTypeList } from './chProcessReportTypeList/chProcessReportTypeList.component';
import { ChProcessReportTypeIntroduction } from './chProcessReportTypeIntroduction/chProcessReportTypeIntroduction.component';
import { ChProcessReportTypeBodyAndClosing } from './chProcessReportTypeBodyAndClosing/chProcessReportTypeBodyAndClosing.component';

/**
 * CH Process Report Type Router configuration
 * 
 * Converted from UI-Router states:
 * - Process Report Type (container)
 * - General
 * - List
 * - Introduction
 * - Body and Closing
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: ChProcessReportTypeComponent,
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
      },
      {
        path: 'general',
        component: ChProcessReportTypeGeneral,
        data: { 
          title: 'Process Report Type General',
          breadcrumb: 'General'
        }
      },
      {
        path: 'list',
        component: ChProcessReportTypeList,
        data: { 
          title: 'Process Report Type List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'introduction',
        component: ChProcessReportTypeIntroduction,
        data: { 
          title: 'Process Report Type Introduction',
          breadcrumb: 'Introduction'
        }
      },
      {
        path: 'body-closing',
        component: ChProcessReportTypeBodyAndClosing,
        data: { 
          title: 'Process Report Type Body and Closing',
          breadcrumb: 'Body & Closing'
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ChProcessReportTypeRoutingModule {
  
  constructor() {
    // console.log('ChProcessReportType Angular Router configured - 5 routes migrated from UI-Router');
  }
}