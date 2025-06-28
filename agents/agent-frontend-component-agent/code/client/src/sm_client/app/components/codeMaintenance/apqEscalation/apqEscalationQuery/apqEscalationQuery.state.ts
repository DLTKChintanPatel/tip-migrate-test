import {Ng2StateDeclaration} from "@uirouter/angular";
import {ApqEscalationQuery} from './apqEscalationQuery.component';

export const apqEscalationQueryState: Ng2StateDeclaration = { 
  name: "app.apqescalation.apqescalationquery",
  url: "/apqescalationquery",
  component: ApqEscalationQuery
};