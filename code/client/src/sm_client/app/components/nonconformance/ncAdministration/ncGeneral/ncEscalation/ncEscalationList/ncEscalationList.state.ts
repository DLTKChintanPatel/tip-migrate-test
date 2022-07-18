import {Ng2StateDeclaration} from "@uirouter/angular";
import {NcEscalationList} from './ncEscalationList.component';

export const ncEscalationListState: Ng2StateDeclaration = { 
  name: "app.ncescalation.ncescalationlist",
  url: "/ncescalationlist",
  component: NcEscalationList
};