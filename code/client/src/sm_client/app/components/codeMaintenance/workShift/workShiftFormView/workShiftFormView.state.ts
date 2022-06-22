import {Ng2StateDeclaration} from "@uirouter/angular";
import {WorkShiftFormView} from "./workShiftFormView.component";

export const workShiftFormViewState: Ng2StateDeclaration = {
    name: "app.codemaintenance.workshift.workshiftformview",
    url: "/workshiftformview",
    component: WorkShiftFormView
};