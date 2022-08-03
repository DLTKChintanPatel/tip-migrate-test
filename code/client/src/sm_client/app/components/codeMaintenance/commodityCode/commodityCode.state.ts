import {Ng2StateDeclaration} from "@uirouter/angular";
import {CommodityCode} from './commodityCode.component';

export const commodityCodeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.commoditycode",
  url: "/commoditycode",
  component: CommodityCode,
  abstract: true
};