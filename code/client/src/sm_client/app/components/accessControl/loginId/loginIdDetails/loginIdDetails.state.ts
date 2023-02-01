'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { LoginIdDetailsComponent } from "./loginIdDetails.component";

export const loginIdDetailsState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.loginid.loginiddetails",
  url: "/loginiddetails",
  component: LoginIdDetailsComponent,
};