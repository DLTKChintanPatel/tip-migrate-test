import {Ng2StateDeclaration} from "@uirouter/angular";
import {IpTypeList} from "./ipTypeList.component";

export const IpTypeListState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.ipinspect.iptypelist",
    url: "/iptypelist",
    component: IpTypeList
};
