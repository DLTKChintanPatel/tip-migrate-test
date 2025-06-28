import { Ng2StateDeclaration } from "@uirouter/angular";
import { SmCurrentRatingComponent } from "../../../supplierMaster/smCurrentRating/smCurrentRating.component";
import { SmGeneralComponent } from "../../../supplierMaster/smGeneral/smGeneral.component";
import { SmReportSetupComponent } from "../../../supplierMaster/smReportSetup/smReportSetup.component";

export const supplierCategoryUiConfigReportSetupState: Ng2StateDeclaration = { 
    name: "app.suppliercategory.suppliercategoryuiconfig.reportsetup",
    url: "/reportsetup",
    component: SmReportSetupComponent,
  };
