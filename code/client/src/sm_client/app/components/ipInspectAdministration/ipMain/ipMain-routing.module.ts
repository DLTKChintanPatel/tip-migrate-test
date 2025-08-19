import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { IpMainComponent } from './ipMain.component';
import { IpMainSerial } from './ipMainSerial/ipMainSerial.component';
import { IpMainIdent } from './ipMainIdent/ipMainIdent.component';
import { IpMainList } from './ipMainList/ipMainList.component';

/**
 * IP Main Router configuration
 * 
 * Converted from UI-Router states:
 * - IP Main (container)
 * - Serial
 * - Identification
 * - List
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: IpMainComponent,
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
      },
      {
        path: 'serial',
        component: IpMainSerial,
        data: { 
          title: 'IP Main Serial',
          breadcrumb: 'Serial'
        }
      },
      {
        path: 'identification',
        component: IpMainIdent,
        data: { 
          title: 'IP Main Identification',
          breadcrumb: 'Identification'
        }
      },
      {
        path: 'list',
        component: IpMainList,
        data: { 
          title: 'IP Main List',
          breadcrumb: 'List'
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class IpMainRoutingModule {
  
  constructor() {
    // console.log('IpMain Angular Router configured - 4 routes migrated from UI-Router');
  }
}