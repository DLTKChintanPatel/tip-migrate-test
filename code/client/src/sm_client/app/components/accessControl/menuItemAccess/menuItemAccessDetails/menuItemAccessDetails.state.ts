import {Ng2StateDeclaration} from "@uirouter/angular";
import {MenuItemAccessDetails} from './menuItemAccessDetails.component';

export const menuItemAccessDetailsState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.menuitemaccessangular.menuitemaccessdetails",
  url: "/menuitemaccessdetails",
  component: MenuItemAccessDetails,
};