import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProgramCodeList} from "./programCodeList.component";

export const programCodeListState: Ng2StateDeclaration = {
    name: "app.codemaintenance.programcode.programcodelist",
    url: "/programcodelist",
    component: ProgramCodeList
};