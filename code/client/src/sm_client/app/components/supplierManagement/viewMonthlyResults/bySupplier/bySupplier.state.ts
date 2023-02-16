import { Ng2StateDeclaration } from "@uirouter/angular";
import { BySupplier } from "./bySupplier.component";

export const bySupplierState : Ng2StateDeclaration = {
    name: 'app.suppliermanagement.viewmonthlyresults.bysupplier',
    url: '/bysupplier',
    component: BySupplier,
}