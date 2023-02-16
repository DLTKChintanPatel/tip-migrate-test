'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { WorkOrderComponent } from "./workOrder.component";

export const workOrderState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdworkorder.workorder",
  url: "/workorder",
  component: WorkOrderComponent,
};