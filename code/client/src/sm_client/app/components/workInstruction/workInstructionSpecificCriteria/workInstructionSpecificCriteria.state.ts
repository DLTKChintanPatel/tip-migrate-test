import { Ng2StateDeclaration } from "@uirouter/angular";
import { SpecificCriteria } from '../../codeMaintenance/specificCriteria/specificCriteria.component';

export const workInstructionSpecificCriteriaState: Ng2StateDeclaration = { 
  name: "app.workinstruction.workinstructionspecificcriteria",
  url: "/workinstructionspecificcriteria",
  component: SpecificCriteria,
  abstract: true,
};

