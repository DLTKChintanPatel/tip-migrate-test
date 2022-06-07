import {Ng2StateDeclaration} from "@uirouter/angular";
import {ComplaintCodeFormView} from './complaintCodeFormView.component';

export const complaintCodeFormViewState: Ng2StateDeclaration = {
    name: "app.codemaintenance.complaintcode.complaintcodeformview",
    url: "/complaintcodeformview",
    component: ComplaintCodeFormView
};