'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { LoginIdProgramCodeAccessComponent } from "./loginIdProgramCodeAccess.component";

export const loginIdProgramCodeAccessState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.loginid.loginidprogramcodeaccess",
  url: "/loginidprogramcodeaccess",
  component: LoginIdProgramCodeAccessComponent,
};