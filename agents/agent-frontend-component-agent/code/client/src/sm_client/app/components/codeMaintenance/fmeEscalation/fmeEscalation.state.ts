
import {Ng2StateDeclaration} from "@uirouter/angular";
import {FmeEscalation} from './fmeEscalation.component';

export const fmeEscalationState: Ng2StateDeclaration = { 
  name: "app.fmeescalation",
  url: "/fmeescalation",
  component: FmeEscalation,
  abstract: true
};