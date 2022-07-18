import {Ng2StateDeclaration} from "@uirouter/angular";
import {SupplierStatusList} from './supplierStatusList.component';

export const supplierStatusListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.supplierstatus.supplierstatuslist",
  url: "/supplierstatuslist",
  component: SupplierStatusList
};