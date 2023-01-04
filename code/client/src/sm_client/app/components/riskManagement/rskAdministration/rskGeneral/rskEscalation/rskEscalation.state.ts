import {Ng2StateDeclaration} from "@uirouter/angular";
import {RskEscalation} from './rskEscalation.component';

export const rskEscalationState: Ng2StateDeclaration = { 
  name: "app.rskescalation",
  url: "/rskescalation",
  component: RskEscalation,
  abstract: true
};