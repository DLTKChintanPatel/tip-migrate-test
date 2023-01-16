import {Ng2StateDeclaration} from "@uirouter/angular";
import {SupplierCommAdmin} from './supplierCommAdmin.component';

export const supplierCommAdminState: Ng2StateDeclaration = {
    name: "app.suppliermanagement.suppliercommadmin",
    url: "/suppliercommadmin",
    component: SupplierCommAdmin,
    abstract: true
};