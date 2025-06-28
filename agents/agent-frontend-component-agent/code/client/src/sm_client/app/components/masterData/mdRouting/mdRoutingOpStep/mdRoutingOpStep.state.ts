'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { MdRoutingOpStepComponent } from "./mdRoutingOpStep.component";

export const mdRoutingOpStepState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdrouting.mdroutingopstep",
  url: "/mdroutingopstep",
  component: MdRoutingOpStepComponent
};