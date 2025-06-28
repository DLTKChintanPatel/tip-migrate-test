import {Ng2StateDeclaration} from "@uirouter/angular";
import {ContractToLocationRelationList} from './contractToLocationRelationList.component';

export const contractToLocationRelationListState: Ng2StateDeclaration = { 
  name: "app.contracttolocationrelation.contracttolocationrelationlist",
  url: "/contracttolocationrelationlist",
  component: ContractToLocationRelationList
};