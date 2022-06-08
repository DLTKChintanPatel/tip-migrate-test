import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProductSubgroupFormView} from "./productSubgroupFormView.component";

export const productSubgroupFormViewState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.codemaintenance.productsubgroup.productsubgroupformview",
    url: "/productsubgroupformview",
    component: ProductSubgroupFormView
};