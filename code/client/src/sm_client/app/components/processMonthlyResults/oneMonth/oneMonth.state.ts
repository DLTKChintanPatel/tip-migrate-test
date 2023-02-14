import {Ng2StateDeclaration} from "@uirouter/angular";
import {OneMonth} from "./oneMonth.component";

export const OneMonthState: Ng2StateDeclaration = {
    name: "app.processmonthlyresults.onemonth",
    url: "/onemonth",
    component: OneMonth,
};
