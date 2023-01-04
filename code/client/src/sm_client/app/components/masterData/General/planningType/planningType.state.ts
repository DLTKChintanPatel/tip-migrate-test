import {Ng2StateDeclaration} from "@uirouter/angular";
import { PlanningType }  from './planningType.component';

export const planningTypeState: Ng2StateDeclaration = { 
  name: "app.masterdata.planningtype",
  url: "/planningtype",
  component: PlanningType,
  abstract: true
};