import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProcessToCommonRelation} from './processToCommonRelation.component';

export const processToCommonRelationState: Ng2StateDeclaration = { 
  name: "app.processtocommonrelation",
  url: "/processtocommonrelation",
  component: ProcessToCommonRelation,
  abstract: true
};