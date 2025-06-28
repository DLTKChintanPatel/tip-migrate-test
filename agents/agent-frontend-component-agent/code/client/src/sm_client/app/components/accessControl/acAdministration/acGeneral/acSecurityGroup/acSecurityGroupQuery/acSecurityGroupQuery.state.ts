// LINT_TAG E670A34FA9CC994D67758C82A0CB8327F1BACCA3DF72E9A6C083DF01FDCC4FA3
'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { AcSecurityGroupQueryComponent } from "./acSecurityGroupQuery.component";

export const acSecurityGroupQueryState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.acsecuritygroup.acsecuritygroupquery",
  url: "/acsecuritygroupquery",
  component: AcSecurityGroupQueryComponent
};