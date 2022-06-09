import {Ng2StateDeclaration} from "@uirouter/angular";
import {PlanningTypeFormView} from './planningTypeFormView.component';

export const planningTypeFormViewState: Ng2StateDeclaration = { 
  name: "app.masterdata.planningtype.planningtypeformview",
  url: "/planningtypeformview",
  component: PlanningTypeFormView
};