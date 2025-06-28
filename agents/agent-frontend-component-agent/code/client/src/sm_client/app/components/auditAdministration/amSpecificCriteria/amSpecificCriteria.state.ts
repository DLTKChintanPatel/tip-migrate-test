import {Ng2StateDeclaration} from "@uirouter/angular";
import {AmSpecificCriteria} from './amSpecificCriteria.component';

export const amSpecificCriteriaState: Ng2StateDeclaration = { 
  name: "app.amspecificcriteria",
  url: "/amspecificcriteria",
  component: AmSpecificCriteria,
  abstract: true
};