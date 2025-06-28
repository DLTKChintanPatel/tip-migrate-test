import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProjectToProgramRelationList} from './projectToProgramRelationList.component';

export const projectToProgramRelationListState: Ng2StateDeclaration = { 
  name: "app.projecttoprogramrelation.projecttoprogramrelationlist",
  url: "/projecttoprogramrelationlist",
  component: ProjectToProgramRelationList
};