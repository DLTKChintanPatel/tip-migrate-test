import { Ng2StateDeclaration } from "@uirouter/angular";
import { WorkInstructionSpecificInstructionsComponent } from '../../workInstructionSpecificInstructions/workInstructionSpecificInstructions.component';

export const WorkOrderStepSpecificInstructionsState: Ng2StateDeclaration = { 
  name: "app.workinstruction.workordersteprelation.workorderstepspecificinstructions",
  url: "/workorderstepspecificinstructions",
  component: WorkInstructionSpecificInstructionsComponent,
};
