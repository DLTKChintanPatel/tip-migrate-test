import {Ng2StateDeclaration} from "@uirouter/angular";
import {DefectToFactoryRelation} from './defectToFactoryRelation.component';

export const defectToFactoryRelationState: Ng2StateDeclaration = { 
  name: "app.defecttofactoryrelation",
  url: "/defecttofactoryrelation",
  component: DefectToFactoryRelation,
  abstract: true
};