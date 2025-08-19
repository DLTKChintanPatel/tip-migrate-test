import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { RiPriorityByProject } from './riPriorityByProject.component';
import { RiPriorityByProjectQuery } from './riPriorityByProjectQuery/riPriorityByProjectQuery.component';
import { RiPriorityByProjectList } from './riPriorityByProjectList/riPriorityByProjectList.component';
import { RiPriorityByProjectFormView } from './riPriorityByProjectFormView/riPriorityByProjectFormView.component';

/**
 * RI Priority By Project Router configuration
 * 
 * Converted from UI-Router states:
 * - app.riprioritybyproject (abstract) -> /riprioritybyproject (container)
 * - app.riprioritybyproject.riprioritybyprojectquery -> /riprioritybyproject/query
 * - app.riprioritybyproject.riprioritybyprojectlist -> /riprioritybyproject/list
 * - app.riprioritybyproject.riprioritybyprojectformview -> /riprioritybyproject/form
 * 
 * Migration Status: Batch 3 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: RiPriorityByProject,
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'query',
        component: RiPriorityByProjectQuery,
        data: { 
          title: 'RI Priority By Project Query',
          breadcrumb: 'Query'
        }
      },
      {
        path: 'list',
        component: RiPriorityByProjectList,
        data: { 
          title: 'RI Priority By Project List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'form',
        component: RiPriorityByProjectFormView,
        data: { 
          title: 'RI Priority By Project Form',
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
export class RiPriorityByProjectRoutingModule {
  
  constructor() {
    // console.log('RiPriorityByProject Angular Router configured - 4 routes migrated from UI-Router');
  }
}