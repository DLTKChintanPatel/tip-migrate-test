import {Ng2StateDeclaration} from "@uirouter/angular";
import {MenuItemAccess} from './menuItemAccess.component';

export const menuItemAccessState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.menuitemaccessangular",
  url: "/menuitemaccessangular",
  component: MenuItemAccess,
  abstract: true
};