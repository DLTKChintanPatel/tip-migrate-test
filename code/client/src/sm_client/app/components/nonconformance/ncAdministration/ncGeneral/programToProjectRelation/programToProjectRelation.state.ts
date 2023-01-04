import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProgramToProjectRelation} from './programToProjectRelation.component';

export const programToProjectRelationState: Ng2StateDeclaration = { 
  name: "app.programtoprojectrelation",
  url: "/programtoprojectrelation",
  component: ProgramToProjectRelation,
  abstract: true
};