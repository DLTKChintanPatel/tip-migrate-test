'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { DeviceApproval } from "./deviceApproval.component";


export const DeviceApprovalState: Ng2StateDeclaration = { 
  name: "app.traceableconfiguration.deviceapproval",
  url: "/deviceapproval",
  component: DeviceApproval 
  
  
};