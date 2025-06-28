import {Ng2StateDeclaration} from "@uirouter/angular";
import {ThreeMonth} from "./threeMonth.component";

export const ThreeMonthState: Ng2StateDeclaration = {
    name: "app.processmonthlyresults.threemonth",
    url: "/threemonth",
    component: ThreeMonth,
};
