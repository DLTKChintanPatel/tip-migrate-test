import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaApprovalsComponent } from "./caApprovals.component";

export const CaApprovalsState: Ng2StateDeclaration = {
  name: "app.correctiveaction.caapprovals",
  url: "/caapprovals",
  component: CaApprovalsComponent,
  params: {
    "canAutoProcess": null,
    "reverse":        false
  }
};