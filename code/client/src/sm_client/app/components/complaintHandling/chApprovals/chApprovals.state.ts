import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChApprovalsComponent } from "./chApprovals.component";

export const chApprovalsState: Ng2StateDeclaration = {
    name: 'app.complainthandling.chapprovals',
    url: '/chapprovals',
    component: ChApprovalsComponent,
    params: {
        "canAutoProcess": null,
    }
}