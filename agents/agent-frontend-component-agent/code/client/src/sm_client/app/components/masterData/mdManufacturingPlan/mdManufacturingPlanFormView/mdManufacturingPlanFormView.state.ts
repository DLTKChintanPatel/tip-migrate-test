'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { MdManufacturingPlanFormViewComponent } from "./mdManufacturingPlanFormView.component";

export const mdManufacturingPlanFormViewState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanformview",
  url: "/mdmanufacturingplanformview",
  component: MdManufacturingPlanFormViewComponent
};
