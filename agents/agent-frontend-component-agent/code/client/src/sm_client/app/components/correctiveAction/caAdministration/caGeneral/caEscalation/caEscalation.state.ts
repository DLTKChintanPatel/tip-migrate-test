import {Ng2StateDeclaration} from "@uirouter/angular";
import {CaEscalation} from './caEscalation.component';

export const caEscalationState: Ng2StateDeclaration = { 
  name: "app.caescalation",
  url: "/caescalation",
  component: CaEscalation,
  abstract: true
};