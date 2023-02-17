'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { SpecificInstructionComponent } from "./specificInstruction.component";

export const specificInstructionState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.specificinstruction",
  url: "/specificinstruction",
  component: SpecificInstructionComponent
};
