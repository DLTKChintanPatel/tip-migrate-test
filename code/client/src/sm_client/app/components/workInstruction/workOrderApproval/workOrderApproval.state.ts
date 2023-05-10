'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { WorkOrderApprovalComponent } from "./workOrderApproval.component";

export const WorkOrderApprovalState: Ng2StateDeclaration = { 
  name: "app.workinstruction.workorderapproval",
  url: "/workorderapproval",
  component: WorkOrderApprovalComponent,
};