import {Ng2StateDeclaration} from "@uirouter/angular";
import {RepairOrder} from './repairOrder.component';

export const repairOrderState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.repairorder",
  url: "/repairorder",
  component: RepairOrder,
  abstract: true
};