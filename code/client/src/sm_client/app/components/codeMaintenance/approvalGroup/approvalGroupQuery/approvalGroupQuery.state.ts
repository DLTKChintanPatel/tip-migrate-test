import {Ng2StateDeclaration} from "@uirouter/angular";
import { ApprovalGroupQueryComponent } from "./approvalGroupQuery.component";

export const approvalGroupQueryState: Ng2StateDeclaration = { 
  name: "app.approvalgroup.approvalgroupquery",
  url: "/approvalgroupquery",
  component: ApprovalGroupQueryComponent,
};