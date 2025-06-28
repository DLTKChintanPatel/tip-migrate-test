import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProductSubgroup} from "./productSubgroup.component";

export const productSubgroupState: Ng2StateDeclaration = {
    name: "app.codemaintenance.productsubgroup",
    url: "/productsubgroup",
    component: ProductSubgroup,
    abstract: true
};