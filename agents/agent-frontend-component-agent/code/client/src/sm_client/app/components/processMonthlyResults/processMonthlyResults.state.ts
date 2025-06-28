import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProcessMonthlyResults} from "./processMonthlyResults.component";

export const ProcessMonthlyResultsState: Ng2StateDeclaration = {
    name: "app.processmonthlyresults",
    url: "/processmonthlyresults",
    component: ProcessMonthlyResults,
    abstract: true
};
