import {Ng2StateDeclaration} from "@uirouter/angular";
import {FactoryToOperationRelation} from './factoryToOperationRelation.component';

export const factoryToOperationRelationState: Ng2StateDeclaration = { 
  name: "app.factorytooperationrelation",
  url: "/factorytooperationrelation",
  component: FactoryToOperationRelation,
  abstract: true
};