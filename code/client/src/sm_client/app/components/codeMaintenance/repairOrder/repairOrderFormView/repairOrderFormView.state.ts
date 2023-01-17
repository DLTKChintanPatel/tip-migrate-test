import {Ng2StateDeclaration} from "@uirouter/angular";
import {RepairOrderFormView} from './repairOrderFormView.component';

export const repairOrderFormViewState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.repairorder.repairorderformview",
  url: "/repairorderformview",
  component: RepairOrderFormView
};