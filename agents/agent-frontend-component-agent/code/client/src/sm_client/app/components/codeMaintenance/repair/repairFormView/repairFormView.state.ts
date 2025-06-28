import {Ng2StateDeclaration} from "@uirouter/angular";
import {RepairFormView} from './repairFormView.component';

export const repairFormViewState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.repair.repairformview",
  url: "/repairformview",
  component: RepairFormView
};