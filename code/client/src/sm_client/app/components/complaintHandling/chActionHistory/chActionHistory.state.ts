import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChActionHistoryComponent } from "./chActionHistory.component";

export const chActionHistoryState: Ng2StateDeclaration = {
    name: 'app.complainthandling.chactionhistory',
    url: '/chactionhistory',
    component: ChActionHistoryComponent
}