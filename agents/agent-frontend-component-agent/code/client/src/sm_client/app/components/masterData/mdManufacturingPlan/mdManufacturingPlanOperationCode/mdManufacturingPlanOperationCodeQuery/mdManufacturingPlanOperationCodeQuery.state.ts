import { Ng2StateDeclaration } from "@uirouter/angular";
import { OperationCodeQueryComponent } from "../../../../codeMaintenance/operationCode/operationCodeQuery/operationCodeQuery.component";

export const mdManufacturingPlanOperationCodeQueryState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodequery",
  url: "/mdmanufacturingplanoperationcodequery",
  component: OperationCodeQueryComponent,
};