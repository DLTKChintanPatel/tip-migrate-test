import {Ng2StateDeclaration} from "@uirouter/angular";
import {ComplaintCode} from './complaintCode.component';

export const complaintCodeState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.codemaintenance.complaintcode",
    url: "/complaintcode",
    component: ComplaintCode,
    abstract: true
};