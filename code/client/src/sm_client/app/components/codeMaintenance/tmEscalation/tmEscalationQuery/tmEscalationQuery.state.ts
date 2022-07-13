import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmEscalationQuery} from './tmEscalationQuery.component';

export const tmEscalationQueryState: Ng2StateDeclaration = { 
  name: "app.tmescalation.tmescalationquery",
  url: "/tmescalationquery",
  component: TmEscalationQuery
};