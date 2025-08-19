import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { NcVoid } from './ncVoid.component';
import { NcVoidQuery } from './ncVoidQuery/ncVoidQuery.component';
import { NcVoidList } from './ncVoidList/ncVoidList.component';
import { NcVoidFormView } from './ncVoidFormView/ncVoidFormView.component';

/**
 * NC Void Router configuration
 * 
 * Converted from UI-Router states:
 * - app.ncvoid (abstract) -> /ncvoid (container)
 * - app.ncvoid.ncvoidquery -> /ncvoid/query
 * - app.ncvoid.ncvoidlist -> /ncvoid/list
 * - app.ncvoid.ncvoidform -> /ncvoid/form
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: NcVoid,
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'query',
        component: NcVoidQuery,
        data: { 
          title: 'NC Void Query',
          breadcrumb: 'Query'
        }
      },
      {
        path: 'list',
        component: NcVoidList,
        data: { 
          title: 'NC Void List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'form',
        component: NcVoidFormView,
        data: { 
          title: 'NC Void Form',
          breadcrumb: 'Form'
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NcVoidRoutingModule {
  
  constructor() {
    // console.log('NcVoid Angular Router configured - 4 routes migrated from UI-Router');
  }
}