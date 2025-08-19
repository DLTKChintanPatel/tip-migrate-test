import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CaVoid } from './caVoid.component';
import { CaVoidQuery } from './caVoidQuery/caVoidQuery.component';
import { CaVoidList } from './caVoidList/caVoidList.component';
import { CaVoidFormView } from './caVoidFormView/caVoidFormView.component';

/**
 * CA Void Router configuration
 * 
 * Converted from UI-Router states:
 * - app.cavoid (abstract) -> /cavoid (container)
 * - app.cavoid.cavoidquery -> /cavoid/query
 * - app.cavoid.cavoidlist -> /cavoid/list
 * - app.cavoid.cavoidform -> /cavoid/form
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: CaVoid,
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'query',
        component: CaVoidQuery,
        data: { 
          title: 'CA Void Query',
          breadcrumb: 'Query'
        }
      },
      {
        path: 'list',
        component: CaVoidList,
        data: { 
          title: 'CA Void List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'form',
        component: CaVoidFormView,
        data: { 
          title: 'CA Void Form',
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
export class CaVoidRoutingModule {
  
  constructor() {
    // console.log('CaVoid Angular Router configured - 4 routes migrated from UI-Router');
  }
}