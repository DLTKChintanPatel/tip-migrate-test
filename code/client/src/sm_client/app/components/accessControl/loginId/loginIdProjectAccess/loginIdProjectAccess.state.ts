'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { LoginIdProjectAccessComponent } from "./loginIdProjectAccess.component";

export const loginIdProjectAccessState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.loginid.loginidprojectaccess",
  url: "/loginidprojectaccess",
  component: LoginIdProjectAccessComponent,
};