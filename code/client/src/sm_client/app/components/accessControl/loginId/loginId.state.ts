'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { LoginIdComponent } from "./loginId.component";

export const loginIdState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.loginid",
  url: "/loginid",
  component: LoginIdComponent,
  abstract: true
};