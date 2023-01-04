import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmEscalationList} from './tmEscalationList.component';

export const tmEscalationListState: Ng2StateDeclaration = { 
  name: "app.tmescalation.tmescalationlist",
  url: "/tmescalationlist",
  component: TmEscalationList
};