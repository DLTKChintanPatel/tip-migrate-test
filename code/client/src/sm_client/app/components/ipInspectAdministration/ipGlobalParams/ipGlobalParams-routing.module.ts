import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { IpGlobalParams } from './ipGlobalParams.component';
import { IpGlobalParamsHistory } from './ipGlobalParamsHistory/ipGlobalParamsHistory.component';
import { IpGlobalParamsValidation } from './ipGlobalParamsValidation/ipGlobalParamsValidation.component';

/**
 * IP Global Params Router configuration
 * 
 * Converted from UI-Router states:
 * - IP Global Params (container)
 * - Global Params History
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: IpGlobalParams,
    children: [
      {
        path: '',
        redirectTo: 'params',
        pathMatch: 'full'
      },
      {
        path: 'params',
        component: IpGlobalParams,
        data: { 
          title: 'IP Global Parameters',
          breadcrumb: 'Parameters'
        }
      },
      {
        path: 'history',
        component: IpGlobalParamsHistory,
        data: { 
          title: 'IP Global Parameters History',
          breadcrumb: 'History'
        }
      },
      {
        path: 'validation',
        component: IpGlobalParamsValidation,
        data: { 
          title: 'IP Global Parameters Validation',
          breadcrumb: 'Validation'
        }
      }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [],
})
export class IpGlobalParamsRoutingModule {
  
  constructor() {
    // console.log('IpGlobalParams Angular Router configured - 2 routes migrated from UI-Router');
  }
}