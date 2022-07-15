import {Ng2StateDeclaration} from "@uirouter/angular";
import {DmEscalationList} from './dmEscalationList.component';

export const dmEscalationListState: Ng2StateDeclaration = { 
  name: "app.dmescalation.dmescalationlist",
  url: "/dmescalationlist",
  component: DmEscalationList
};