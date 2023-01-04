import {Ng2StateDeclaration} from "@uirouter/angular";
import {CaEscalationQuery} from './caEscalationQuery.component';

export const caEscalationQueryState: Ng2StateDeclaration = { 
  name: "app.caescalation.caescalationquery",
  url: "/caescalationquery",
  component: CaEscalationQuery
};