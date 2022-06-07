import {Ng2StateDeclaration} from "@uirouter/angular";
import { WorkCenterFormView } from './workCenterFormView.component';
 
export const workCenterFormViewState: Ng2StateDeclaration = {
  name: "app.codemaintenance.workcenter.workcenterformview",
  url: "/workcenterformview",
  component: WorkCenterFormView
};