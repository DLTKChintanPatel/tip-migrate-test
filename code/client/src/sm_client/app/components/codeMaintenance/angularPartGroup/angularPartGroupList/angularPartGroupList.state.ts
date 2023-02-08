import {Ng2StateDeclaration} from "@uirouter/angular";
import {AngularPartGroupList} from './angularPartGroupList.component';

export const angularPartGroupListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.angularpartgroup.angularpartgrouplist",
  url: "/angularpartgrouplist",
  component: AngularPartGroupList
};