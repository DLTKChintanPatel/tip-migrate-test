import {Ng2StateDeclaration} from "@uirouter/angular";
import {RiPartGroupQuery} from './riPartGroupQuery.component';

export const riPartGroupQueryState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.ripartgrouptocommonrelation.ripartgroupquery",
    url: "/ripartgroupquery",
    component: RiPartGroupQuery
};
