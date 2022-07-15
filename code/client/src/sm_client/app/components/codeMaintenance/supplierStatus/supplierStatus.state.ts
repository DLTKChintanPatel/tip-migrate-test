import {Ng2StateDeclaration} from "@uirouter/angular";
import {SupplierStatus} from './supplierStatus.component';

export const supplierStatusState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.supplierstatus",
  url: "/supplierstatus",
  component: SupplierStatus,
  abstract: true
};