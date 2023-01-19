import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProcedureToCommonRelation} from './procedureToCommonRelation.component';

export const procedureToCommonRelationState: Ng2StateDeclaration = { 
  name: "app.proceduretocommonrelation",
  url: "/proceduretocommonrelation",
  component: ProcedureToCommonRelation,
  abstract: true
};