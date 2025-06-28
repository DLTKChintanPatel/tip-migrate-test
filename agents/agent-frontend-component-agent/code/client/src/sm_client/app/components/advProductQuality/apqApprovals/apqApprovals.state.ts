import {Ng2StateDeclaration} from "@uirouter/angular";
import { ApqApprovalsComponent } from "./apqApprovals.component";

export const apqApprovalsState: Ng2StateDeclaration = {
  name: "app.advproductquality.apqapprovals",
  url: "/apqapprovals",
  component: ApqApprovalsComponent
};