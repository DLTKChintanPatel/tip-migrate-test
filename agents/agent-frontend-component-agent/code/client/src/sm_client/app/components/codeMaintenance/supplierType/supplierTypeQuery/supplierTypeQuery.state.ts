import {Ng2StateDeclaration} from "@uirouter/angular";
import {SupplierTypeQuery} from './supplierTypeQuery.component';

export const supplierTypeQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.suppliertype.suppliertypequery",
  url: "/suppliertypequery",
  component: SupplierTypeQuery
};