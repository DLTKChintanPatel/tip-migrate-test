import {Ng2StateDeclaration} from "@uirouter/angular";
import {ComplaintCodeList} from './complaintCodeList.component';

export const complaintCodeListState: Ng2StateDeclaration = {
    name: "app.codemaintenance.complaintcode.complaintcodelist",
    url: "/complaintcodelist",
    component: ComplaintCodeList
};
