import {Ng2StateDeclaration} from "@uirouter/angular";
import {PlanningTypeQuery} from './planningTypeQuery.component';

export const planningTypeQueryState: Ng2StateDeclaration = { 
  name: "app.masterdata.planningtype.planningtypequery",
  url: "/planningtypequery",
  component: PlanningTypeQuery
};