import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProjectToNcrApprovalRelation} from './projectToNcrApprovalRelation.component';

export const projectToNcrApprovalRelationState: Ng2StateDeclaration = { 
  name: "app.projecttoncrapprovalrelation",
  url: "/projecttoncrapprovalrelation",
  component: ProjectToNcrApprovalRelation,
  abstract: true
};