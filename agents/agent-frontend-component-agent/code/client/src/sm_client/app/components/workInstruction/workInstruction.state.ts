'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { WorkInstructionController } from "./workInstruction.component";

export const workInstructionState: Ng2StateDeclaration = { 
  name: "app.workinstruction",
  url: "/workinstruction",
  component: WorkInstructionController,
  abstract: true,
  params: {
    accessType: null
  }
};