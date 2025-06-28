import {Ng2StateDeclaration} from "@uirouter/angular";
import {RepairList} from './repairList.component';

export const repairListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.repair.repairlist",
  url: "/repairlist",
  component: RepairList
};