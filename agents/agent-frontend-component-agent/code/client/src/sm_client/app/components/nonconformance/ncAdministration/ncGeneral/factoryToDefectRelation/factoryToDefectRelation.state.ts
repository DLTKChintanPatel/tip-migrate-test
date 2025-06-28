import {Ng2StateDeclaration} from "@uirouter/angular";
import {FactoryToDefectRelation} from './factoryToDefectRelation.component';

export const factoryToDefectRelationState: Ng2StateDeclaration = { 
  name: "app.factorytodefectrelation",
  url: "/factorytodefectrelation",
  component: FactoryToDefectRelation,
  abstract: true
};