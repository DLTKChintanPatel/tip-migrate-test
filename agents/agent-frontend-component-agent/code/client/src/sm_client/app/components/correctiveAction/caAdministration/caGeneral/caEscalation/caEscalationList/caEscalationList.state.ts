import {Ng2StateDeclaration} from "@uirouter/angular";
import {CaEscalationList} from './caEscalationList.component';

export const caEscalationListState: Ng2StateDeclaration = { 
  name: "app.caescalation.caescalationlist",
  url: "/caescalationlist",
  component: CaEscalationList
};