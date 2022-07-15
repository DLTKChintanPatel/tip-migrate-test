import {Ng2StateDeclaration} from "@uirouter/angular";
import {NcEscalation} from './ncEscalation.component';

export const ncEscalationState: Ng2StateDeclaration = { 
  name: "app.ncescalation",
  url: "/ncescalation",
  component: NcEscalation,
  abstract: true
};