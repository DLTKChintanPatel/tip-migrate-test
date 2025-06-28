import {Ng2StateDeclaration} from "@uirouter/angular";
import { RskApprovalsComponent } from "./rskApprovals.component";

export const rskApprovalsState: Ng2StateDeclaration = {
  name: "app.riskmanagement.rskapprovals",
  url: "/rskapprovals",
  component: RskApprovalsComponent
};