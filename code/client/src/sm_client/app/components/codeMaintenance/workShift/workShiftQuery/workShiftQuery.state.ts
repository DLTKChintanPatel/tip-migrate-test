import { Ng2StateDeclaration } from "@uirouter/angular";
import { WorkShiftQuery } from "./workShiftQuery.component";

export const workShiftQueryState: Ng2StateDeclaration = {
    name: "app.codemaintenance.workshift.workshiftquery",
    url: "/workShiftQuery",
    component: WorkShiftQuery
};