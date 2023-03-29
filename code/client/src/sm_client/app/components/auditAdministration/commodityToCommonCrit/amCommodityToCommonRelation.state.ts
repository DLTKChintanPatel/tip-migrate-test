import { Ng2StateDeclaration } from "@uirouter/angular";
import { CommodityToCommonRelation } from "./amCommodityToCommonRelation.component";

export const amCommodityToCommonRelationState: Ng2StateDeclaration = {
    name: "app.amcommoditytocommonrelation",
    url: "/amcommoditytocommonrelation",
    component: CommodityToCommonRelation,
    abstract: true
};
