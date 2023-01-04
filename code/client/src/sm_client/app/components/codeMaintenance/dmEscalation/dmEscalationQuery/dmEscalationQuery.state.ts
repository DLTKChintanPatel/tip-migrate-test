import {Ng2StateDeclaration} from "@uirouter/angular";
import {DmEscalationQuery} from './dmEscalationQuery.component';

export const dmEscalationQueryState: Ng2StateDeclaration = { 
  name: "app.dmescalation.dmescalationquery",
  url: "/dmescalationquery",
  component: DmEscalationQuery
};