import {Ng2StateDeclaration} from "@uirouter/angular";
import {DefectLocationToDefectRelation} from './defectLocationToDefectRelation.component';

export const defectLocationToDefectRelationState: Ng2StateDeclaration = { 
  name: "app.defectlocationtodefectrelation",
  url: "/defectlocationtodefectrelation",
  component: DefectLocationToDefectRelation,
  abstract: true
};