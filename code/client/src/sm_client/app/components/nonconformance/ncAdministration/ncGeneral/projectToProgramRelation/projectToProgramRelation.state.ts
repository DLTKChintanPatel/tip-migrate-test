import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProjectToProgramRelation} from './projectToProgramRelation.component';

export const projectToProgramRelationState: Ng2StateDeclaration = { 
  name: "app.projecttoprogramrelation",
  url: "/projecttoprogramrelation",
  component: ProjectToProgramRelation,
  abstract: true
};