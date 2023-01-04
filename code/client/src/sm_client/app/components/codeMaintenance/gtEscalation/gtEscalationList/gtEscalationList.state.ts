import {Ng2StateDeclaration} from "@uirouter/angular";
import {GtEscalationList} from './gtEscalationList.component';

export const gtEscalationListState: Ng2StateDeclaration = { 
  name: "app.gtescalation.gtescalationlist",
  url: "/gtescalationlist",
  component: GtEscalationList
};