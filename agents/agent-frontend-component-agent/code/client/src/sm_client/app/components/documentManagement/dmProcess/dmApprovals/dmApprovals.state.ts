import { Ng2StateDeclaration } from "@uirouter/angular";
import { DmApprovals } from "./dmApprovals.component";

export const dmApprovalsState: Ng2StateDeclaration = {
    name: "app.documentmanagement.dmprocess.dmapprovals",
    url: "/dmapprovals",
    component: DmApprovals,
};