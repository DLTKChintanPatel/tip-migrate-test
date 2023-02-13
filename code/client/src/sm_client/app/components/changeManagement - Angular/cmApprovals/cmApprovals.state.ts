import {Ng2StateDeclaration} from "@uirouter/angular";
import { CmApprovalsComponent } from "./cmApprovals.component";

export const cmApprovalsState: Ng2StateDeclaration = {
  name: "app.changemanagement.cmapprovals",
  url: "/cmapprovals",
  component: CmApprovalsComponent
};