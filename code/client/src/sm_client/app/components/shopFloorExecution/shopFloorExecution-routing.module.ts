import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ShopFloorExecutionComponent } from './shopFloorExecution.component';
import { SfeListComponent } from './sfeList/sfeList.component';

/**
 * Shop Floor Execution Router configuration
 * 
 * Converted from UI-Router states:
 * - app.shopfloorexecution (container)
 * - app.shopfloorexecution.sfelist (list)
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: ShopFloorExecutionComponent,
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
      },
      {
        path: 'list',
        component: SfeListComponent,
        data: { 
          title: 'Shop Floor Execution List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'traceable-configuration',
        loadComponent: () => import('../traceableConfiguration/traceableConfiguration.component').then(m => m.TraceableConfiguration),
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full'
          },
          {
            path: 'list',
            loadComponent: () => import('../traceableConfiguration/tcList/tcList.component').then(m => m.TcList),
            data: { 
              title: 'SFE Traceable Configuration List',
              breadcrumb: 'TC List'
            }
          },
          {
            path: 'manage-indenture',
            loadComponent: () => import('../traceableConfiguration/tcManageIndenture/tcManageIndenture.component').then(m => m.TcManageIndentureComponent),
            children: [
              {
                path: '',
                redirectTo: 'config',
                pathMatch: 'full'
              },
              {
                path: 'config',
                loadComponent: () => import('../traceableConfiguration/tcManageIndenture/tcManageIndentureConfig/tcManageIndentureConfig.component').then(m => m.TcManageIndentureConfigComponent),
                data: { 
                  title: 'SFE TC Manage Indenture Config',
                  breadcrumb: 'Manage Indenture Config'
                }
              }
            ]
          },
          {
            path: 'device-approval',
            loadComponent: () => import('../traceableConfiguration/deviceApproval/deviceApproval.component').then(m => m.DeviceApproval),
            data: { 
              title: 'SFE Device Approval',
              breadcrumb: 'Device Approval'
            }
          }
        ]
      }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [],
})
export class ShopFloorExecutionRoutingModule {
  
  constructor() {
    // console.log('ShopFloorExecution Angular Router configured - 2 routes migrated from UI-Router');
  }
}

export { routes };