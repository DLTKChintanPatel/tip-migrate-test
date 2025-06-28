import {Ng2StateDeclaration} from "@uirouter/angular";
import { CommodityToCommonList } from "./commodityToCommonRelationList.component";

export const commodityToCommonListState: Ng2StateDeclaration = { 
  name: "app.ipcommoditytocommonrelation.commoditytocommonlist",
  url: "/commoditytocommonlist",
  component: CommodityToCommonList
};