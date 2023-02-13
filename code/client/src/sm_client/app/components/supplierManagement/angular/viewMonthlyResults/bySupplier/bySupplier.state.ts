import { Ng2StateDeclaration } from "@uirouter/angular";
import { BySupplier } from "./bySupplier.component";

export const bySupplierState : Ng2StateDeclaration = {
    name: 'app.suppliermanagement.angularviewmonthlyresults.angularbysupplier',
    url: '/angularbysupplier',
    component: BySupplier,
}