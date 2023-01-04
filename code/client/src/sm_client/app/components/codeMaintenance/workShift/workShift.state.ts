import {Ng2StateDeclaration} from "@uirouter/angular";
import {WorkShift} from "./workShift.component";

export const WorkShiftState: Ng2StateDeclaration = {
    name: "app.codemaintenance.workshift",
    url: "/workshift",
    component: WorkShift,
    abstract: true
};