import {Ng2StateDeclaration} from "@uirouter/angular";
import {CmEscalationList} from './cmEscalationList.component';

export const cmEscalationListState: Ng2StateDeclaration = { 
  name: "app.cmescalation.cmescalationlist",
  url: "/cmescalationlist",
  component: CmEscalationList
};