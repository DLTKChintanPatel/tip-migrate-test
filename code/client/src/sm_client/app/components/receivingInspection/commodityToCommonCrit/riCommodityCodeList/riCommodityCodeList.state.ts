import {Ng2StateDeclaration} from "@uirouter/angular";
import {RiCommodityCodeList} from './riCommodityCodeList.component';

export const riCommodityCodeListState: Ng2StateDeclaration = { 
  name: "app.ricommoditytocommonrelation.ricommoditycodelist",
  url: "/ricommoditycodelist",
  component: RiCommodityCodeList
};