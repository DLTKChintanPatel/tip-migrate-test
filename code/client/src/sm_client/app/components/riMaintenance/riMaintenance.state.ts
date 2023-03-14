import {Ng2StateDeclaration} from "@uirouter/angular";
import { RiMaintenanceComponent } from "./riMaintenance.component";

export const RiMaintenanceState: Ng2StateDeclaration = { 
  name: "app.rimaintenance",
  url: "/rimaintenance",
  component: RiMaintenanceComponent,
  abstract: true
};