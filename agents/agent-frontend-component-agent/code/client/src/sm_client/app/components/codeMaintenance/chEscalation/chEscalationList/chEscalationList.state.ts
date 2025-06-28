import {Ng2StateDeclaration} from "@uirouter/angular";
import {ChEscalationList} from './chEscalationList.component';

export const chEscalationListState: Ng2StateDeclaration = { 
  name: "app.chescalation.chescalationlist",
  url: "/chescalationlist",
  component: ChEscalationList
};