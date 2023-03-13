// LINT_TAG D0FF1005BDF63C025CC6EB2306108E1F04C568C01E46C613C87206875F77B1AE
'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { AcSecurityGroupComponent } from "./acSecurityGroup.component";

export const acSecurityGroupState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.acsecuritygroup",
  url: "/acsecuritygroup",
  component: AcSecurityGroupComponent
};
