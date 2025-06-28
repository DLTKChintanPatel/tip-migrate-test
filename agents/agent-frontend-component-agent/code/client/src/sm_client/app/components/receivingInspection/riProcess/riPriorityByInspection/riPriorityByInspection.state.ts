import {Ng2StateDeclaration} from "@uirouter/angular";
import {RiPriorityByInspection} from './riPriorityByInspection.component';

export const riPriorityByInspectionState: Ng2StateDeclaration = { 
  name: "app.riprioritybyinspection",
  url: "/riprioritybyinspection",
  component: RiPriorityByInspection,
  abstract: true
};