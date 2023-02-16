import { Ng2StateDeclaration } from "@uirouter/angular";
import { ByCommodity } from "./byCommodity.component";

export const byCommodityState : Ng2StateDeclaration = {
    name: 'app.viewmonthlyresults.bycommodity',
    url: '/bycommodity',
    component: ByCommodity,
}