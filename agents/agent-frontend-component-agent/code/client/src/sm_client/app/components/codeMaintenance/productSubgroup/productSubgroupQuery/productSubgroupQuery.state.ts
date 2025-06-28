import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProductSubgroupQuery} from "./productSubgroupQuery.component";

export const productSubgroupQueryState: Ng2StateDeclaration = {
    name: "app.codemaintenance.productsubgroup.productsubgroupquery",
    url: "/productsubgroupquery",
    component: ProductSubgroupQuery
};