import {Ng2StateDeclaration} from "@uirouter/angular";
import {SpecificCriteria} from './specificCriteria.component';

export const specificCriteriaState: Ng2StateDeclaration = { 
  name: "app.specificcriteria",
  url: "/specificcriteria",
  component: SpecificCriteria,
  abstract: true
};