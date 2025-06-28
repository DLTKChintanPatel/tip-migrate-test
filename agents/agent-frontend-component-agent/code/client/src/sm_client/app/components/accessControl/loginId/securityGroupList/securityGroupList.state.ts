'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { SecurityGroupListComponent } from "./securityGroupList.component";

export const securityGroupListState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.loginid.loginidsecuritygrouplist",
  url: "/loginidsecuritygrouplist",
  component: SecurityGroupListComponent,
};