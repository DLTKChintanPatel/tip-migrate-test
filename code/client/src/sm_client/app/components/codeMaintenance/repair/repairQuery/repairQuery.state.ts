import {Ng2StateDeclaration} from "@uirouter/angular";
import {RepairQuery} from './repairQuery.component';

export const repairQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.repair.repairquery",
  url: "/repairquery",
  component: RepairQuery
};