'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { WorkInstructionStepRelationComponent } from "./workInstructionStepRelation.component";

export const WorkInstructionStepRelationState: Ng2StateDeclaration = { 
  name: "app.workinstruction.workinstructionsteprelation",
  url: "/workinstructionsteprelation",
  component: WorkInstructionStepRelationComponent,
};