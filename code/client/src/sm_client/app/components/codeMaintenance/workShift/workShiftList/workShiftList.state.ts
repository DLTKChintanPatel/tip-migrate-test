import { Ng2StateDeclaration } from "@uirouter/angular";
import { WorkShiftList } from "./workShiftList.component";

export const workShiftListState: Ng2StateDeclaration = {
    name: "app.codemaintenance.workshift.workshiftlist",
    url: "/workShiftList",
    component: WorkShiftList
};