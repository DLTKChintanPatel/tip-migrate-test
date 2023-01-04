import {Ng2StateDeclaration} from "@uirouter/angular";
import {PlanningTypeList} from './planningTypeList.component';

export const planningTypeListState: Ng2StateDeclaration = { 
  name: "app.masterdata.planningtype.planningtypelist",
  url: "/planningtypelist",
  component: PlanningTypeList
};
