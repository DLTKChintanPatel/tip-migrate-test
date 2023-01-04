import {Ng2StateDeclaration} from "@uirouter/angular";
import {ChEscalation} from './chEscalation.component';

export const chEscalationState: Ng2StateDeclaration = { 
  name: "app.chescalation",
  url: "/chescalation",
  component: ChEscalation,
  abstract: true
};