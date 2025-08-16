import { Ng2StateDeclaration } from "@uirouter/angular";
import { ReceivingInspectionIdentification } from "../../../../receivingInspection/receivingInspectionIdentification/receivingInspectionIdentification.component";

export const riSetupUiConfigIdentificationState: Ng2StateDeclaration = { 
  name: "app.riparameters.uiconfiguration.identification",
  url: "/identification",
  component: ReceivingInspectionIdentification,
};