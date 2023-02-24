import {Ng2StateDeclaration} from "@uirouter/angular";
import { RiMaintenanceIdentification } from "./riMaintenanceIdentification.component";

export const RiMaintenanceIdentificationState: Ng2StateDeclaration = { 
  name: "app.rimaintenance.rimaintenanceidentification",
  url: "/rimaintenanceidentification",
  component: RiMaintenanceIdentification,
  params: {
    "createNewRecord":  false,
    "createInspOrigin": null,
    "focusId":          null
  }
};