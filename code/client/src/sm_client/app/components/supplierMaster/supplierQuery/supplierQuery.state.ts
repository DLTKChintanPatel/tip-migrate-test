import { Ng2StateDeclaration } from "@uirouter/angular";
import { SupplierQueryComponent } from "./supplierQuery.component";

export const supplierQueryState: Ng2StateDeclaration = {
    name: "app.suppliermaster.supplierquery",
    url: "/supplierquery",
    component: SupplierQueryComponent,
    params: {
      "data": null
    }
  };