import {Ng2StateDeclaration} from "@uirouter/angular";
import {CmEscalationQuery} from './cmEscalationQuery.component';

export const cmEscalationQueryState: Ng2StateDeclaration = { 
  name: "app.cmescalation.cmescalationquery",
  url: "/cmescalationquery",
  component: CmEscalationQuery
};