'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { MdManufacturingPlanComponent } from "./mdManufacturingPlan.component";

export const mdManufacturingPlanState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdmanufacturingplan",
  url: "/mdmanufacturingplan",
  component: MdManufacturingPlanComponent
};
