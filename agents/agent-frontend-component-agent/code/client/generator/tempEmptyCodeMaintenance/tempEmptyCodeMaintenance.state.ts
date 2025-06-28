import {Ng2StateDeclaration} from "@uirouter/angular";
import {TempEmptyCodeMaintenance} from './tempEmptyCodeMaintenance.component';

export const tempEmptyCodeMaintenanceState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.tempemptycodemaintenance",
  url: "/tempemptycodemaintenance",
  component: TempEmptyCodeMaintenance,
  abstract: true
};