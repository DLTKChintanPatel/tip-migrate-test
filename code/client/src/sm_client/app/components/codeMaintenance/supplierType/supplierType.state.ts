import {Ng2StateDeclaration} from "@uirouter/angular";
import {SupplierType} from './supplierType.component';

export const supplierTypeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.suppliertype",
  url: "/suppliertype",
  component: SupplierType,
  abstract: true
};