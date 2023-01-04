import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProjectToPlanApprovalRelation} from './projectToPlanApprovalRelation.component';

export const projectToPlanApprovalRelationState: Ng2StateDeclaration = { 
  name: "app.masterdata.projecttoplanapprovalrelation",
  url: "/projecttoplanapprovalrelation",
  component: ProjectToPlanApprovalRelation,
  abstract: true
};