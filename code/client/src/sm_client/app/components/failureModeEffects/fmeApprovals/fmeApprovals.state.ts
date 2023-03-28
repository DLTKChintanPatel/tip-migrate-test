import {Ng2StateDeclaration} from "@uirouter/angular";
import { FmeApprovalsComponent } from "./fmeApprovals.component";

export const fmeApprovalsState: Ng2StateDeclaration = {
  name: "app.failuremodeeffects.fmeapprovals",
  url: "/fmeapprovals",
  component: FmeApprovalsComponent
};