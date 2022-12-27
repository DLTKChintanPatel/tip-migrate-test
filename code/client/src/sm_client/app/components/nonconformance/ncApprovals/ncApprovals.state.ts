import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcApprovalsComponent } from "./ncApprovals.component";

export const NcApprovalsState: Ng2StateDeclaration = {
  name: "app.nonconformance.ncapprovals",
  url: "/ncapprovals",
  component: NcApprovalsComponent,
  params: {
    "canAutoProcess": null,
    "reverse":        false
  }
};