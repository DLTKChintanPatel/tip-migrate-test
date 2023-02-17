'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { LoginIdQueryComponent } from "./loginIdQuery.component";

export const loginIdQueryState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.loginid.loginidquery",
  url: "/loginidquery",
  component: LoginIdQueryComponent,
};