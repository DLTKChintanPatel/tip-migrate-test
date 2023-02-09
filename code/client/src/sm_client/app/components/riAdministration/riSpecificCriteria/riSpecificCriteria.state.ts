import {Ng2StateDeclaration} from "@uirouter/angular";
import {RiSpecificCriteria} from './riSpecificCriteria.component';

export const riSpecificCriteriaState: Ng2StateDeclaration = { 
  name: "app.rispecificcriteria",
  url: "/rispecificcriteria",
  component: RiSpecificCriteria,
  abstract: true
};