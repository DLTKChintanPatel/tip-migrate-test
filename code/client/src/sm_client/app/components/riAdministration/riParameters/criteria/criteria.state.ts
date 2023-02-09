import {Ng2StateDeclaration} from "@uirouter/angular";
import {Criteria} from './criteria.component';

export const criteriaState: Ng2StateDeclaration = { 
  name: "app.riparameters.criteria",
  url: "/criteria",
  component: Criteria
};