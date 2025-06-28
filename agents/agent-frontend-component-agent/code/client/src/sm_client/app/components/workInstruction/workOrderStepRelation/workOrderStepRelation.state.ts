'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { WorkOrderStepRelationComponent } from "./workOrderStepRelation.component";

export const WorkOrderStepRelationState: Ng2StateDeclaration = { 
  name: "app.workinstruction.workordersteprelation",
  url: "/workordersteprelation",
  component: WorkOrderStepRelationComponent,
};

