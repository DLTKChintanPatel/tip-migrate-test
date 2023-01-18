import { Ng2StateDeclaration } from "@uirouter/angular";
import { RepairOrderWorkOrders } from './repairOrderWorkOrders.component';

export const repairOrderWorkOrdersState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.repairorder.repairorderworkorders",
  url: "/repairorderworkorders",
  component: RepairOrderWorkOrders
};