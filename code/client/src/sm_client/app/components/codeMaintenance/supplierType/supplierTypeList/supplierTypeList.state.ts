import {Ng2StateDeclaration} from "@uirouter/angular";
import {SupplierTypeList} from './supplierTypeList.component';

export const supplierTypeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.suppliertype.suppliertypelist",
  url: "/suppliertypelist",
  component: SupplierTypeList
};