import {Ng2StateDeclaration} from "@uirouter/angular";
import {FmeEscalationList} from './fmeEscalationList.component';

export const fmeEscalationListState: Ng2StateDeclaration = { 
  name: "app.fmeescalation.fmeescalationlist",
  url: "/fmeescalationlist",
  component: FmeEscalationList
};