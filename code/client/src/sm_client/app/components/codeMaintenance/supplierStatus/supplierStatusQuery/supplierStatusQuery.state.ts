import {Ng2StateDeclaration} from "@uirouter/angular";
import {SupplierStatusQuery} from './supplierStatusQuery.component';

export const supplierStatusQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.supplierstatus.supplierstatusquery",
  url: "/supplierstatusquery",
  component: SupplierStatusQuery
};