import {Ng2StateDeclaration} from "@uirouter/angular";
import {AmPartGroupList} from './amPartGroupList.component';

export const amPartGroupListState: Ng2StateDeclaration = { 
  name: "app.ampartgrouptocommonrelation.ampartgrouplist",
  url: "/ampartgrouplist",
  component: AmPartGroupList
};