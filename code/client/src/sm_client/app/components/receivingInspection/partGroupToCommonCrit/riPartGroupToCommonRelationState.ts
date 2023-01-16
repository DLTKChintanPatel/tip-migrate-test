
import {Ng2StateDeclaration} from "@uirouter/angular";
import {PartGroupToCommonRelation} from "./riPartGroupToCommonRelation.component";

export const riPartGroupToCommonRelationState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.ripartgrouptocommonrelation",
    url: "/ripartgrouptocommonrelation",
    abstract: true,
    component: PartGroupToCommonRelation
};
