import { Ng2StateDeclaration } from "@uirouter/angular";
import { OperationCodeApprovalsComponent } from "../../../../codeMaintenance/operationCode/operationCodeApprovals/operationCodeApprovals.component";

export const mdManufacturingPlanOperationCodeApprovalsState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodeapprovals",
  url: "/mdmanufacturingplanoperationcodeapprovals",
  component: OperationCodeApprovalsComponent,
  params: {
    "moduleName":       'SFE',
  }
};