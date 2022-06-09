import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProductSubgroupList} from "./productSubgroupList.component";

export const productSubgroupListState: Ng2StateDeclaration = {
    name: "app.codemaintenance.productsubgroup.productsubgrouplist",
    url: "/productsubgrouplist",
    component: ProductSubgroupList
};