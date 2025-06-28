import { Ng2StateDeclaration } from "@uirouter/angular";
import { SmGeneralComponent } from "../smGeneral/smGeneral.component";
import { SmReportSetupComponent } from "./smReportSetup.component";

export const smReportSetupState: Ng2StateDeclaration = {
    name: "app.suppliermaster.smreportsetup",
    url: "/smreportsetup",
    component: SmReportSetupComponent
  };