import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProductSubgroup} from "./productSubgroup.component";

export const productSubgroupState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.codemaintenance.productsubgroup",
    url: "/productsubgroup",
    component: ProductSubgroup,
    abstract: true
};