import {Ng2StateDeclaration} from "@uirouter/angular";
import {WorkCenter} from './workCenter.component';
 
export const workCenterState: Ng2StateDeclaration = {
  name: "app.codemaintenance.workcenter",
  url: "/workcenter",
  component: WorkCenter,
  abstract: true
};