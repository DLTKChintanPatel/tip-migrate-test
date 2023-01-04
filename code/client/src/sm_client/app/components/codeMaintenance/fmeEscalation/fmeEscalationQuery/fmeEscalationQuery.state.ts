import {Ng2StateDeclaration} from "@uirouter/angular";
import {FmeEscalationQuery} from './fmeEscalationQuery.component';

export const fmeEscalationQueryState: Ng2StateDeclaration = { 
  name: "app.fmeescalation.fmeescalationquery",
  url: "/fmeescalationquery",
  component: FmeEscalationQuery
};