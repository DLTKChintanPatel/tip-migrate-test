import {Ng2StateDeclaration} from "@uirouter/angular";
import {RiPartGroupList} from "./riPartGroupList.component";

export const riPartGroupListState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.ripartgrouptocommonrelation.ripartgrouplist",
    url: "/ripartgrouplist",
    component: RiPartGroupList

};
