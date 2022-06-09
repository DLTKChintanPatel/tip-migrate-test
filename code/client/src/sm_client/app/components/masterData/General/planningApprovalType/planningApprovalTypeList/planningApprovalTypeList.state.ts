import {Ng2StateDeclaration} from "@uirouter/angular";
import {PlanningApprovalTypeListComponent} from './planningApprovalTypeList.component';

export const PlanningApprovalListState: Ng2StateDeclaration = {
  name: 'app.planningapprovaltype.planningapprovaltypelist',
  url: '/planningapprovaltypelist',
  component: PlanningApprovalTypeListComponent
};