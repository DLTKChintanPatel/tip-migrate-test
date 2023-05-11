import { Ng2StateDeclaration } from "@uirouter/angular";
import { SpecificCriteriaList } from '../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.component';

export const workInstructionSpecCritListState: Ng2StateDeclaration = { 
  name: "app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritlist",
  url: "/workinstructionspeccritlist",
  component: SpecificCriteriaList,
};