import {Ng2StateDeclaration} from "@uirouter/angular";
import {NcEscalationQuery} from './ncEscalationQuery.component';

export const ncEscalationQueryState: Ng2StateDeclaration = { 
  name: "app.ncescalation.ncescalationquery",
  url: "/ncescalationquery",
  component: NcEscalationQuery
};