import {Ng2StateDeclaration} from "@uirouter/angular";
import {ChPersonOrApprovalGroup} from './chPersonOrApprovalGroup.component';

export const chPersonOrApprovalGroupState: Ng2StateDeclaration = { 
  name: "app.chpersonorapprovalgroup",
  url: "/chpersonorapprovalgroup",
  component: ChPersonOrApprovalGroup,
  abstract: true
};