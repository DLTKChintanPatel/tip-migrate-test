import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProgramCodeQuery} from "./programCodeQuery.component";

export const programCodeQueryState: Ng2StateDeclaration = {
    name: "app.codemaintenance.programcode.programcodequery",
    url: "/programcodequery",
    component: ProgramCodeQuery
};