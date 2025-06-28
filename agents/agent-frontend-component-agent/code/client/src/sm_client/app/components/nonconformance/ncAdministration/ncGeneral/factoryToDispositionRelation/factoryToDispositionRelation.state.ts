import { Ng2StateDeclaration } from "@uirouter/angular";
import { FactoryToDispositionRelation } from "./factoryToDispositionRelation.component";

export const factoryToDispositionRelationState: Ng2StateDeclaration = { 
  name: "app.factorytodispositionrelation",
  url: "/factorytodispositionrelation",
  component: FactoryToDispositionRelation,
  abstract: true
};