import { Ng2StateDeclaration } from "@uirouter/angular";
import { WorkInstructionSpecificInstructionsListComponent } from '../../../workInstructionSpecificInstructions/workInstructionSpecificInstructionsList/workInstructionSpecificInstructionsList.component';


export const WorkInstructionSpecificInstructionsListState: Ng2StateDeclaration = { 
    name: "app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions.workinstructionstepspecificinstructionslist",
    url: "/workinstructionstepspecificinstructionslist",
    component: WorkInstructionSpecificInstructionsListComponent,
    params: {
      "accessType": null
    }
  };