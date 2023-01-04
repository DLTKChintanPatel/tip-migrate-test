import {Ng2StateDeclaration} from "@uirouter/angular";
import {RiPriorityByPoLineNumber} from './riPriorityByPoLineNumber.component';

export const riPriorityByPoLineNumberState: Ng2StateDeclaration = { 
  name: "app.riprioritybypolinenumber",
  url: "/riprioritybypolinenumber",
  component: RiPriorityByPoLineNumber,
  abstract: true
};