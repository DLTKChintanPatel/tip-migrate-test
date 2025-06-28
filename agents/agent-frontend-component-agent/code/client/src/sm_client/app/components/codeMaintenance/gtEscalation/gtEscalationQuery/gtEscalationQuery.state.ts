import {Ng2StateDeclaration} from "@uirouter/angular";
import {GtEscalationQuery} from './gtEscalationQuery.component';

export const gtEscalationQueryState: Ng2StateDeclaration = { 
  name: "app.gtescalation.gtescalationquery",
  url: "/gtescalationquery",
  component: GtEscalationQuery
};