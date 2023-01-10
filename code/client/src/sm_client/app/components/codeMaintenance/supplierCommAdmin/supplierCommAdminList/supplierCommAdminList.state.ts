import {Ng2StateDeclaration} from "@uirouter/angular";
import {SupplierCommAdminList} from './supplierCommAdminList.component';

export const supplierCommAdminListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.suppliercommadmin.suppliercommadminlist",
  url: "/suppliercommadminlist",
  component: SupplierCommAdminList
};