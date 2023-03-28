import {Ng2StateDeclaration} from "@uirouter/angular";
import { ReceivingInspectionTraceableCodes } from "./riMaintenanceTraceableCodes.component";


export const RiMaintenanceTraceableCodesState: Ng2StateDeclaration = { 
  name: "app.rimaintenance.rimaintenancetraceablecodes",
  url: "/rimaintenancetraceablecodes",
  component: ReceivingInspectionTraceableCodes,
  params:   {
    "focusId": null
}
 
};