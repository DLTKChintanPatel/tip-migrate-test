import {Ng2StateDeclaration} from "@uirouter/angular";
import {TwelveMonth} from "./twelveMonth.component";

export const TwelveMonthState: Ng2StateDeclaration = {
    name: "app.processmonthlyresults.twelvemonth",
    url: "/twelvemonth",
    component: TwelveMonth,
};
