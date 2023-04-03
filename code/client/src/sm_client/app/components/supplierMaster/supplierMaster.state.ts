import { Ng2StateDeclaration } from "@uirouter/angular";
import { SupplierMasterComponent } from "./supplierMaster.component";

export const supplierMasterState: Ng2StateDeclaration = {
    name : "app.suppliermaster",
    url: "/suppliermaster",
    component: SupplierMasterComponent,
    abstract: true
};