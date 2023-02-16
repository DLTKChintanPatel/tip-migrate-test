import {Ng2StateDeclaration} from "@uirouter/angular";
import {SecurityGroupList} from './securityGroupList.component';

export const securityGroupListState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.menuitemaccessangular.securitygrouplist",
  url: "/securitygrouplist",
  component: SecurityGroupList,
};