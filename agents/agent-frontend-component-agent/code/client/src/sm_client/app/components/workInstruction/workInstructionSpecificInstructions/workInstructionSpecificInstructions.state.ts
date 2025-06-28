'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { WorkInstructionSpecificInstructionsComponent } from "./workInstructionSpecificInstructions.component";

export const woOpStepRelState: Ng2StateDeclaration = { 
  name: "app.workinstruction.workinstructionspecificinstructions",
  url: "/workinstructionspecificinstructions",
  component: WorkInstructionSpecificInstructionsComponent,
};