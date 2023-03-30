import { Ng2StateDeclaration } from "@uirouter/angular";
import { AmCommodityQuery } from "./amCommodityQuery.component";


export const commodityQueryState: Ng2StateDeclaration = {
    name: "app.amcommoditytocommonrelation.amcommodityquery",
    url: "/amcommodityquery",
    component: AmCommodityQuery
};
