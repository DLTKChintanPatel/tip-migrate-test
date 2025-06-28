import {Ng2StateDeclaration} from "@uirouter/angular";
import {RepairOrderList} from './repairOrderList.component';

export const repairOrderListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.repairorder.repairorderlist",
  url: "/repairorderlist",
  component: RepairOrderList
};