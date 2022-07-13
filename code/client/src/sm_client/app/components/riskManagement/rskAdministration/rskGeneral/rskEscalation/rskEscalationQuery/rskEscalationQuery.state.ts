import {Ng2StateDeclaration} from "@uirouter/angular";
import {RskEscalationQuery} from './rskEscalationQuery.component';

export const rskEscalationQueryState: Ng2StateDeclaration = { 
  name: "app.rskescalation.rskescalationquery",
  url: "/rskescalationquery",
  component: RskEscalationQuery
};