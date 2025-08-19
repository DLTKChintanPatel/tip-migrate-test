import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CommodityToCommonRelation } from './commodityToCommonRelation.component';
import { CommodityToCommonQuery } from './commodityToCommonRelationQuery/commodityToCommonRelationQuery.component';
import { CommodityToCommonList } from './commodityToCommonRelationList/commodityToCommonRelationList.component';
import { CommodityToCommonCriteria } from './commodityToCommonRelationFormView/commodityToCommonRelationFormView.component';

/**
 * IP Commodity To Common Relation Router configuration
 * 
 * Converted from UI-Router states:
 * - app.ipcommoditytocommonrelation (abstract) -> /ip-commodity-to-common-relation (container)
 * - app.ipcommoditytocommonrelation.commoditytocommonquery -> /ip-commodity-to-common-relation/query
 * - app.ipcommoditytocommonrelation.commoditytocommonlist -> /ip-commodity-to-common-relation/list
 * - app.ipcommoditytocommonrelation.commoditytocommoncriteria -> /ip-commodity-to-common-relation/criteria
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: CommodityToCommonRelation,
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'query',
        component: CommodityToCommonQuery,
        data: { 
          title: 'Commodity To Common Relation Query',
          breadcrumb: 'Query'
        }
      },
      {
        path: 'list',
        component: CommodityToCommonList,
        data: { 
          title: 'Commodity To Common Relation List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'criteria',
        component: CommodityToCommonCriteria,
        data: { 
          title: 'Commodity To Common Criteria',
          breadcrumb: 'Criteria'
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CommodityToCommonRelationRoutingModule {
  
  constructor() {
    // console.log('CommodityToCommonRelation Angular Router configured - 4 routes migrated from UI-Router');
  }
}