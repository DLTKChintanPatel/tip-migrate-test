import {Ng2StateDeclaration} from "@uirouter/angular";
import {CommodityToCommonRelation} from './commodityToCommonRelation.component';

export const commodityToCommonRelationState: Ng2StateDeclaration = { 
  name: "app.ipcommoditytocommonrelation",
  url: "/ipcommoditytocommonrelation",
  component: CommodityToCommonRelation,
  abstract: true
};