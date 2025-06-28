import {Ng2StateDeclaration} from "@uirouter/angular";
import {ApqEscalationList} from './apqEscalationList.component';

export const apqEscalationListState: Ng2StateDeclaration = { 
  name: "app.apqescalation.apqescalationlist",
  url: "/apqescalationlist",
  component: ApqEscalationList
};