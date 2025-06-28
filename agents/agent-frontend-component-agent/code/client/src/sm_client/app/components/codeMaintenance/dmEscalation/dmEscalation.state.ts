import {Ng2StateDeclaration} from "@uirouter/angular";
import {DmEscalation} from './dmEscalation.component';

export const dmEscalationState: Ng2StateDeclaration = { 
  name: "app.dmescalation",
  url: "/dmescalation",
  component: DmEscalation,
  abstract: true
};