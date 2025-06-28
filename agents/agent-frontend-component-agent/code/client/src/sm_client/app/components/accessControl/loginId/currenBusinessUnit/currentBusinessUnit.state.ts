'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { CurrentBusinessUnitComponent } from "./currentBusinessUnit.component";

export const currentBusinessUnitState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.loginid.currentbusinessunit",
  url: "/currentbusinessunit",
  component: CurrentBusinessUnitComponent,
};