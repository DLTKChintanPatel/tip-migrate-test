import {Ng2StateDeclaration} from "@uirouter/angular";
import {SupplierStatusFormView} from './supplierStatusFormView.component';

export const supplierStatusFormViewState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.supplierstatus.supplierstatusformview",
  url: "/supplierstatusformview",
  component: SupplierStatusFormView
};