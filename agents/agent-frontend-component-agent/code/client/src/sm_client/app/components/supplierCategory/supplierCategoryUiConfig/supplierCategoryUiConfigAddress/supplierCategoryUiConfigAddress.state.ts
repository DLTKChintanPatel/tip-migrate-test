import { Ng2StateDeclaration } from "@uirouter/angular";
import { SmAddressComponent } from "../../../supplierMaster/smAddress/smAddress.component";

export const supplierCategoryUiConfigAddressState: Ng2StateDeclaration = { 
    name: "app.suppliercategory.suppliercategoryuiconfig.address",
    url: "/address",
    component: SmAddressComponent,
  };
