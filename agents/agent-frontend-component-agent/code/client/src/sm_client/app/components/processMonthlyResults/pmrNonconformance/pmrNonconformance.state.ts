import {Ng2StateDeclaration} from "@uirouter/angular";
import {PmrNonconformance} from "./pmrNonconformance.component";

export const PmrNonconformanceState: Ng2StateDeclaration = {
    name: "app.processmonthlyresults.pmrnonconformance",
    url: "/pmrnonconformance",
    component: PmrNonconformance,
};
