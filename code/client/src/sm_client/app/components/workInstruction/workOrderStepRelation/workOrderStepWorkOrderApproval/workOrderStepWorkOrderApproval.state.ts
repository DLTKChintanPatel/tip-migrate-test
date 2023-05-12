import { Ng2StateDeclaration } from "@uirouter/angular";
import { WorkOrderApprovalComponent } from '../../workOrderApproval/workOrderApproval.component';

export const WorkOrderStepWorkOrderApprovalState: Ng2StateDeclaration = { 
  name: "app.workinstruction.workordersteprelation.workorderworkorderapproval",
  url: "/workorderstepworkorderapproval",
  component: WorkOrderApprovalComponent,
  abstract: true,
};
