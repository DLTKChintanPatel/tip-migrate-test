import {Ng2StateDeclaration} from "@uirouter/angular";
import {ContractToLocationRelation} from './contractToLocationRelation.component';

export const contractToLocationRelationState: Ng2StateDeclaration = { 
  name: "app.contracttolocationrelation",
  url: "/contracttolocationrelation",
  component: ContractToLocationRelation,
  abstract: true
};