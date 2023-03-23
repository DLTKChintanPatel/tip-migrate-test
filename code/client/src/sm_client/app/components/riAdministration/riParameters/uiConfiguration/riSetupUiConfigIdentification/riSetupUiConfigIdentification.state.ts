import { Ng2StateDeclaration } from "@uirouter/angular";
import { ReceivingInspectionIdentification } from "src/sm_client/app/components/receivingInspection/receivingInspectionIdentification/receivingInspectionIdentification.component";

export const riSetupUiConfigIdentificationState: Ng2StateDeclaration = { 
  name: "app.riparameters.uiconfiguration.identification",
  url: "/identification",
  component: ReceivingInspectionIdentification,
};