import {Ng2StateDeclaration} from "@uirouter/angular";
import { WorkCenterQuery } from './workCenterQuery.component';
 
export const workCenterQueryState: Ng2StateDeclaration = {
  name: "app.codemaintenance.workcenter.workcenterquery",
  url: "/workcenterquery",
  component: WorkCenterQuery
};