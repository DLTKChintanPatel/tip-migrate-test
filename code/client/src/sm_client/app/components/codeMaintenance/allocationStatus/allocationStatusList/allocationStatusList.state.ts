import {Ng2StateDeclaration} from "@uirouter/angular";
import {AllocationStatusList} from './allocationStatusList.component';

export const allocationStatusListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.allocationstatus.allocationstatuslist",
  url: "/allocationstatuslist",
  component: AllocationStatusList
};