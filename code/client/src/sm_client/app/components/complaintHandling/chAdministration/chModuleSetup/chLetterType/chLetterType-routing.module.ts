import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ChLetterTypeComponent } from './chLetterType.component';
import { ChLetterTypeClosing } from './chLetterTypeClosing/chLetterTypeClosing.component';
import { ChLetterTypeIntroduction } from './chLetterTypeIntroduction/chLetterTypeIntroduction.component';
import { ChLetterTypeGeneral } from './chLetterTypeGeneral/chLetterTypeGeneral.component';
import { ChLetterTypeList } from './chLetterTypeList/chLetterTypeList.component';

/**
 * CH Letter Type Router configuration
 * 
 * Converted from UI-Router states:
 * - Letter Type (container)
 * - Closing
 * - Introduction
 * - General
 * - List
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: ChLetterTypeComponent,
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
      },
      {
        path: 'closing',
        component: ChLetterTypeClosing,
        data: { 
          title: 'Letter Type Closing',
          breadcrumb: 'Closing'
        }
      },
      {
        path: 'introduction',
        component: ChLetterTypeIntroduction,
        data: { 
          title: 'Letter Type Introduction',
          breadcrumb: 'Introduction'
        }
      },
      {
        path: 'general',
        component: ChLetterTypeGeneral,
        data: { 
          title: 'Letter Type General',
          breadcrumb: 'General'
        }
      },
      {
        path: 'list',
        component: ChLetterTypeList,
        data: { 
          title: 'Letter Type List',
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
export class ChLetterTypeRoutingModule {
  
  constructor() {
    // console.log('ChLetterType Angular Router configured - 5 routes migrated from UI-Router');
  }
}