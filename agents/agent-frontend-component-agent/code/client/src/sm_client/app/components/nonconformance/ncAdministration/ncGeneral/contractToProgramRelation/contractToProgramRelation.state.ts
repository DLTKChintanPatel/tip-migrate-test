import {Ng2StateDeclaration} from "@uirouter/angular";
import {ContractToProgramRelation} from './contractToProgramRelation.component';

export const contractToProgramRelationState: Ng2StateDeclaration = { 
  name: "app.contracttoprogramrelation",
  url: "/contracttoprogramrelation",
  component: ContractToProgramRelation,
  abstract: true
};