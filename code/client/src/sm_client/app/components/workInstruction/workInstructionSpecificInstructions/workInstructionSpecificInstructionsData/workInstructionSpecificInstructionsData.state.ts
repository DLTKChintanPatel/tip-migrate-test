'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { WorkInstructionSpecificInstructionsDataComponent } from "./workInstructionSpecificInstructionsData.component";

export const workInstructionSpecificInstructionDataState: Ng2StateDeclaration = { 
  name: "app.workinstruction.workinstructionspecificinstructions.workinstructionspecificinstructionsdata",
  url: "/workinstructionspecificinstructionsdata",
  component: WorkInstructionSpecificInstructionsDataComponent,
  params: {
    module: null
  }
};