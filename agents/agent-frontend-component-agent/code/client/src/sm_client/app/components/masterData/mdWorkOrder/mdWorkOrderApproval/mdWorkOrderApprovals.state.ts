'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { MdWorkOrderApprovalsComponent } from "./mdWorkOrderApprovals.component";

export const mdWorkOrderApprovalsState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdworkorder.mdworkorderapprovals",
  url: "/mdworkorderapprovals",
  component: MdWorkOrderApprovalsComponent,
};