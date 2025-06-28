import {Ng2StateDeclaration} from "@uirouter/angular";
import { CommodityToCommonQuery } from "./commodityToCommonRelationQuery.component";

export const commodityToCommonQueryState: Ng2StateDeclaration = { 
  name: "app.ipcommoditytocommonrelation.commoditytocommonquery",
  url: "/commoditytocommonquery",
  component: CommodityToCommonQuery
};