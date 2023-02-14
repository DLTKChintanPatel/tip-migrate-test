import { Ng2StateDeclaration } from "@uirouter/angular";
import { SupplierGridView } from "./supplierGridView.component";

export const supplierGridViewState : Ng2StateDeclaration = {
    name: 'app.suppliermanagement.viewmonthlyresults.suppliergridview',
    url: '/suppliergridview',
    component: SupplierGridView,
}