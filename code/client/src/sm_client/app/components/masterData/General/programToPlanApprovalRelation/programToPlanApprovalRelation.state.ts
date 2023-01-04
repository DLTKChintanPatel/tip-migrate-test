import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProgramToPlanApprovalRelation} from './programToPlanApprovalRelation.component';

export const programToPlanApprovalRelationState: Ng2StateDeclaration = { 
  name: "app.programtoplanapprovalrelation",
  url: "/programtoplanapprovalrelation",
  component: ProgramToPlanApprovalRelation,
  abstract: true
};