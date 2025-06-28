import {Ng2StateDeclaration} from "@uirouter/angular";
import {Qualitative} from "./qualitative.component";

export const QualitativeState: Ng2StateDeclaration = {
    name: "app.processmonthlyresults.qualitative",
    url: "/qualitative",
    component: Qualitative,
};
