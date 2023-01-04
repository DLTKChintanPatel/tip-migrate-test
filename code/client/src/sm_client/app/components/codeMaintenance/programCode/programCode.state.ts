import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProgramCode} from "./programCode.component";

export const programCodeState: Ng2StateDeclaration = {
    name: "app.codemaintenance.programcode",
    url: "/programcode",
    component: ProgramCode,
    abstract: true
};