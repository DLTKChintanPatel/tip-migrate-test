'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { MdManufacturingPlanApprovalComponent } from "./mdManufacturingPlanApproval.component";

export const mdManufacturingPlanApprovalState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanapproval",
  url: "/mdmanufacturingplanapproval",
  component: MdManufacturingPlanApprovalComponent
};
