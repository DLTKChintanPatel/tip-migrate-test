import {Ng2StateDeclaration} from "@uirouter/angular";
import {CommodityCodeQuery} from './commodityCodeQuery.component';

export const commodityCodeQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.commoditycode.commoditycodequery",
  url: "/commoditycodequery",
  component: CommodityCodeQuery
};