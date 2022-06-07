import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProductGroupFormView} from './productGroupFormView.component';

export const ProductGroupFormViewState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.productgroup.productgroupformview",
  url: "/productgroupformview",
  component: ProductGroupFormView
};