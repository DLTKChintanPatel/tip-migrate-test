import { Ng2StateDeclaration } from "@uirouter/angular";
import { SmCurrentRatingComponent } from "../../../supplierMaster/smCurrentRating/smCurrentRating.component";
import { SmGeneralComponent } from "../../../supplierMaster/smGeneral/smGeneral.component";

export const supplierCategoryUiConfigGeneralState: Ng2StateDeclaration = { 
    name: "app.suppliercategory.suppliercategoryuiconfig.general",
    url: "/general",
    component: SmGeneralComponent,
  };
