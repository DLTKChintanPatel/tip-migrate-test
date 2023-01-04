import {Ng2StateDeclaration} from "@uirouter/angular";
import {GtEscalation} from './gtEscalation.component';

export const gtEscalationState: Ng2StateDeclaration = { 
  name: "app.gtescalation",
  url: "/gtescalation",
  component: GtEscalation,
  abstract: true
};