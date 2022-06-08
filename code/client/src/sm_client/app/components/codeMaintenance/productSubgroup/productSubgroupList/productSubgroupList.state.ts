import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProductSubgroupList} from "./productSubgroupList.component";

export const productSubgroupListState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.codemaintenance.productsubgroup.productsubgrouplist",
    url: "/productsubgrouplist",
    component: ProductSubgroupList
};