import { Ng2StateDeclaration } from "@uirouter/angular";
import { WorkInstructionSpecificInstructionsComponent } from '../../workInstructionSpecificInstructions/workInstructionSpecificInstructions.component';

export const WorkInstructionStepSpecificInstructionsState: Ng2StateDeclaration = { 
  name: "app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions",
  url: "/workinstructionstepspecificinstructions",
  component: WorkInstructionSpecificInstructionsComponent,
  abstract: true,
};
