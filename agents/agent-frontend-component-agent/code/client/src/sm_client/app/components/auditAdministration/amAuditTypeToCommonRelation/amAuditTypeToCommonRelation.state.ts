import {Ng2StateDeclaration} from "@uirouter/angular";
import {AmAuditTypeToCommonRelation} from './amAuditTypeToCommonRelation.component';

export const amAuditTypeToCommonRelationState: Ng2StateDeclaration = { 
  name: "app.amaudittypetocommonrelation",
  url: "/amaudittypetocommonrelation",
  component: AmAuditTypeToCommonRelation,
  abstract: true
};