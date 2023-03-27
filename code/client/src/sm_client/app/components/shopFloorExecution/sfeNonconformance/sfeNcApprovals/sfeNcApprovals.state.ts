import { Ng2StateDeclaration } from "@uirouter/angular";
import { NcApprovalsComponent } from "../../../nonconformance/ncApprovals/ncApprovals.component";

export const sfeNcApprovalsState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfenonconformance.sfencapprovals',
  url:  '/sfencapprovals',
  component: NcApprovalsComponent,
};