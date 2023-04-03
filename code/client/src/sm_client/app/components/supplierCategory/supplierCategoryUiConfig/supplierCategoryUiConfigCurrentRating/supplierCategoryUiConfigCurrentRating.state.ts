import { Ng2StateDeclaration } from "@uirouter/angular";
import { SmCurrentRatingComponent } from "../../../supplierMaster/smCurrentRating/smCurrentRating.component";

export const supplierCategoryUiConfigCurrentRatingState: Ng2StateDeclaration = { 
    name: "app.suppliercategory.suppliercategoryuiconfig.currentrating",
    url: "/currentrating",
    component: SmCurrentRatingComponent,
  };
