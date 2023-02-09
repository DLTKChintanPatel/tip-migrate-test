import {Ng2StateDeclaration} from "@uirouter/angular";
import {SixMonth} from "./sixMonth.component";

export const SixMonthState: Ng2StateDeclaration = {
    name: "app.processmonthlyresults.sixmonth",
    url: "/sixmonth",
    component: SixMonth,
};
