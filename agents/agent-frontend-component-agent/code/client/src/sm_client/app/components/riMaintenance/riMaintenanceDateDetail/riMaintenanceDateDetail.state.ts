import {Ng2StateDeclaration} from "@uirouter/angular";
import {RiMaintenanceDateDetail} from "./riMaintenanceDateDetail.component";

export const RiMaintenanceDateDetailState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.rimaintenance.rimaintenancedatedetail",
    url: "/rimaintenancedatedetail",
    component: RiMaintenanceDateDetail
};
