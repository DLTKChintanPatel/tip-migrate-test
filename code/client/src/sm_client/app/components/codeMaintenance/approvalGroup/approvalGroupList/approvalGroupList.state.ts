import {Ng2StateDeclaration} from "@uirouter/angular";
import { ApprovalGroupListComponent } from "./approvalGroupList.component";

export const approvalGroupListState: Ng2StateDeclaration = { 
  name: "app.approvalgroup.approvalgrouplist",
  url: "/approvalgrouplist",
  component: ApprovalGroupListComponent,

};