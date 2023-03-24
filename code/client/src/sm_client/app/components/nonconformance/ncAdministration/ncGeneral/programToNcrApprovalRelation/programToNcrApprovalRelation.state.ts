import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProgramToNcrApprovalRelation} from './programToNcrApprovalRelation.component';

export const programToNcrApprovalRelationState: Ng2StateDeclaration = { 
  name: "app.programtoncrapprovalrelation",
  url: "/programtoncrapprovalrelation",
  component: ProgramToNcrApprovalRelation,
  abstract: true
};