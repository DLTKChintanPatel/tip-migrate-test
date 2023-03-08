// LINT_TAG DFA93539AFD1CAEC690EE77AD8609252A057ABA34E064560B5A0D0AF7B047DED
'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { AcSecurityGroupListComponent } from "./acSecurityGroupList.component";

export const acSecurityGroupListState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.acsecuritygroup.acsecuritygrouplist",
  url: "/acsecuritygrouplist",
  component: AcSecurityGroupListComponent
};