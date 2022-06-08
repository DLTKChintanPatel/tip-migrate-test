import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProductSubgroup} from "../productSubgroup.component";
import {ProductSubgroupQuery} from "./productSubgroupQuery.component";

export const productSubgroupQueryState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.codemaintenance.productsubgroup.productsubgroupquery",
    url: "/productsubgroupquery",
    component: ProductSubgroupQuery
};