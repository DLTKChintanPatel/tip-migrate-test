import { Ng2StateDeclaration } from "@uirouter/angular";
import { SpecificCriteriaList } from '../../../../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.component';

export const WorkInstructionStepSpecCritListState: Ng2StateDeclaration = { 
  name: "app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritlist",
  url: "/workinstructionstepspeccritlist",
  component: SpecificCriteriaList,
  params: {'accessType': null}
};