import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProgramToProjectRelationList} from './programToProjectRelationList.component';

export const programToProjectRelationListState: Ng2StateDeclaration = { 
  name: "app.programtoprojectrelation.programtoprojectrelationlist",
  url: "/programtoprojectrelationlist",
  component: ProgramToProjectRelationList
};