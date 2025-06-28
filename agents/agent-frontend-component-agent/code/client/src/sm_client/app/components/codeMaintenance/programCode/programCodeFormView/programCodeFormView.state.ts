import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProgramCodeFormView} from "./programCodeFormView.component";

export const programCodeFormViewState: Ng2StateDeclaration = {
    name: "app.codemaintenance.programcode.programcodeformview",
    url: "/programcodeformview",
    component: ProgramCodeFormView
};