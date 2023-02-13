import { Ng2StateDeclaration } from "@uirouter/angular";
import { ByCommodityCode } from "./byCommodityCode.component";

export const byCommodityCodeState : Ng2StateDeclaration = {
    name: 'app.suppliermanagement.angularviewmonthlyresults.angularbycommoditycode',
    url: '/angularbycommoditycode',
    component: ByCommodityCode,
}