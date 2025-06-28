import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProcessToDefectRelation} from './processToDefectRelation.component';

export const processToDefectRelationState: Ng2StateDeclaration = { 
  name: "app.processtodefectrelation",
  url: "/processtodefectrelation",
  component: ProcessToDefectRelation,
  abstract: true
};