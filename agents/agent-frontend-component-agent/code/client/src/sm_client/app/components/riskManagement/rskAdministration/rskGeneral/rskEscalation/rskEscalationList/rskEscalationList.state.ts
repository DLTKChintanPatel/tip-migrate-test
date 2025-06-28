import {Ng2StateDeclaration} from "@uirouter/angular";
import {RskEscalationList} from './rskEscalationList.component';

export const rskEscalationListState: Ng2StateDeclaration = { 
  name: "app.rskescalation.rskescalationlist",
  url: "/rskescalationlist",
  component: RskEscalationList
};