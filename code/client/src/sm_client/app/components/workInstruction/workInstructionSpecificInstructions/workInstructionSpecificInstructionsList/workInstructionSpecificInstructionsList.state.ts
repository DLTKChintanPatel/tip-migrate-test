// 'use strict';
'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { WorkInstructionSpecificInstructionsListComponent } from "./workInstructionSpecificInstructionsList.component";

export const WorkInstructionSpecificInstructionsListState: Ng2StateDeclaration = { 
  name: "app.workinstruction.workinstructionspecificinstructions.workinstructionspecificinstructionslist",
  url: "/workinstructionspecificinstructions",
  component: WorkInstructionSpecificInstructionsListComponent
};

