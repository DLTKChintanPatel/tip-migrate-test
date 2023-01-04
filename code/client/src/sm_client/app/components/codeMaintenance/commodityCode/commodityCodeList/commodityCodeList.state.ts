import {Ng2StateDeclaration} from "@uirouter/angular";
import {CommodityCodeList} from './commodityCodeList.component';

export const commodityCodeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.commoditycode.commoditycodelist",
  url: "/commoditycodelist",
  component: CommodityCodeList
};