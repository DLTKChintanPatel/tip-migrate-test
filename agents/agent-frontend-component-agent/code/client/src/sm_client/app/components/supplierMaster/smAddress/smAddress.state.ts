import { Ng2StateDeclaration } from "@uirouter/angular";
import { SmAddressComponent } from "./smAddress.component";

export const smAddressState: Ng2StateDeclaration = {
    name: "app.suppliermaster.smaddress",
    url: "/smaddress",
    component: SmAddressComponent,
    params: {
      "data": null
    }
  };