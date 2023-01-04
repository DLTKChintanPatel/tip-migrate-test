import {Ng2StateDeclaration} from "@uirouter/angular";
import {AmCommonCriteria} from './amCommonCriteria.component';

export const amCommonCriteriaState: Ng2StateDeclaration = { 
  name: "app.amcommoncriteria",
  url: "/amcommoncriteria",
  component: AmCommonCriteria,
  abstract: true
};