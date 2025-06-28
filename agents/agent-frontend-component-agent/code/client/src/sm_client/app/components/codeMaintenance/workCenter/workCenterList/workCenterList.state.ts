import {Ng2StateDeclaration} from "@uirouter/angular";
import { WorkCenterList } from './workCenterList.component';
 
export const workCenterListState: Ng2StateDeclaration = {
  name: "app.codemaintenance.workcenter.workcenterlist",
  url: "/workcenterlist",
  component: WorkCenterList
};