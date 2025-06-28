'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { LoginIdListComponent } from "./loginIdList.component";

export const loginIdListState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.loginid.loginidlist",
  url: "/loginidlist",
  component: LoginIdListComponent,
};