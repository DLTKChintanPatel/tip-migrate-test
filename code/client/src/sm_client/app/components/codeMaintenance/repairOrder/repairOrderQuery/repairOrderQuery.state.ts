import {Ng2StateDeclaration} from "@uirouter/angular";
import {RepairOrderQuery} from './repairOrderQuery.component';

export const repairOrderQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.repairorder.repairorderquery",
  url: "/repairorderquery",
  component: RepairOrderQuery
};