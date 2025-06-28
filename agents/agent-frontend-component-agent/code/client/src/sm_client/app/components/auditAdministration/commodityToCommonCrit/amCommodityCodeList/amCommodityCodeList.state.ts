import { Ng2StateDeclaration } from "@uirouter/angular";
import { AmCommodityCodeList } from "./amCommodityCodeList.component";


export const commodityCodeListState: Ng2StateDeclaration = {
    name: "app.amcommoditytocommonrelation.amcommoditycodelist",
    url: "/amcommoditycodelist",
    component: AmCommodityCodeList
};
