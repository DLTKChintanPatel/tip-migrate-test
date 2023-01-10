import {Ng2StateDeclaration} from "@uirouter/angular";
import {SupplierCommAdmin} from './supplierCommAdmin.component';

export const supplierCommAdminState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.suppliercommadmin",
  url: "/suppliercommadmin",
  component: SupplierCommAdmin,
  abstract: true
};