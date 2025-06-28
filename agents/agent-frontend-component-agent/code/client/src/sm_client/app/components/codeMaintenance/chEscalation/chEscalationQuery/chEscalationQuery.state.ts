import {Ng2StateDeclaration} from "@uirouter/angular";
import {ChEscalationQuery} from './chEscalationQuery.component';

export const chEscalationQueryState: Ng2StateDeclaration = { 
  name: "app.chescalation.chescalationquery",
  url: "/chescalationquery",
  component: ChEscalationQuery
};