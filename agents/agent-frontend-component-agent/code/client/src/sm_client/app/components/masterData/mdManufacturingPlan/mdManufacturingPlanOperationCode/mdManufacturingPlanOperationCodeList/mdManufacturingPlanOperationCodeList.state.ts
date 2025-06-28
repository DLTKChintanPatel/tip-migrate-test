import { Ng2StateDeclaration } from "@uirouter/angular";
import { OperationCodeListComponent } from "../../../../codeMaintenance/operationCode/operationCodeList/operationCodeList.component";

export const mdManufacturingPlanOperationCodeListState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodelist",
  url: "/mdmanufacturingplanoperationcodelist",
  component: OperationCodeListComponent,
  params: {
    "accessType": null
  }
};

