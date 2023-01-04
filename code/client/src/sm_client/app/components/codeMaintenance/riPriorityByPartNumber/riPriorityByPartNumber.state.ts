import {Ng2StateDeclaration} from "@uirouter/angular";
import {RiPriorityByPartNumber} from './riPriorityByPartNumber.component';

export const riPriorityByPartNumberState: Ng2StateDeclaration = { 
  name: "app.riprioritybypartnumber",
  url: "/riprioritybypartnumber",
  component: RiPriorityByPartNumber,
  abstract: true
};