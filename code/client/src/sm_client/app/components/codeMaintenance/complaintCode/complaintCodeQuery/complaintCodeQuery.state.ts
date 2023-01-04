import {Ng2StateDeclaration} from "@uirouter/angular";
import {ComplaintCodeQuery} from './complaintCodeQuery.component';

export const complaintCodeQueryState: Ng2StateDeclaration = {
    name: "app.codemaintenance.complaintcode.complaintcodequery",
    url: "/complaintcodequery",
    component: ComplaintCodeQuery
};
