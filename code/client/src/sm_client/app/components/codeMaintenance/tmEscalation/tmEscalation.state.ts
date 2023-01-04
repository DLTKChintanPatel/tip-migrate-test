import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmEscalation} from './tmEscalation.component';

export const tmEscalationState: Ng2StateDeclaration = { 
  name: "app.tmescalation",
  url: "/tmescalation",
  component: TmEscalation,
  abstract: true
};