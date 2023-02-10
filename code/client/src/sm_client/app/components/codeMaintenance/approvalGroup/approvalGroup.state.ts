import {Ng2StateDeclaration} from "@uirouter/angular";
import { ApprovalGroupComponent } from "./approvalGroup.component";

export const approvalGroupState: Ng2StateDeclaration = { 
  name: "app.approvalgroup",
  url: "/approvalgroup",
  component: ApprovalGroupComponent,
  abstract: true
};