import {Ng2StateDeclaration} from "@uirouter/angular";
import {SupplierCommAdminQuery} from './supplierCommAdminQuery.component';

export const supplierCommAdminQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.suppliercommadmin.suppliercommadminquery",
  url: "/suppliercommadminquery",
  component: SupplierCommAdminQuery
};