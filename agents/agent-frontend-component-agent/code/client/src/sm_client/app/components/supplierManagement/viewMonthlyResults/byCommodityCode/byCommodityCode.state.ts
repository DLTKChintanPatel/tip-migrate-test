import { Ng2StateDeclaration } from "@uirouter/angular";
import { ByCommodityCode } from "./byCommodityCode.component";

export const byCommodityCodeState : Ng2StateDeclaration = {
    name: 'app.suppliermanagement.viewmonthlyresults.bycommoditycode',
    url: '/bycommoditycode',
    component: ByCommodityCode,
}