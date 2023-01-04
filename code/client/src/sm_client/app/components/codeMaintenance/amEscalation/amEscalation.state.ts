import {Ng2StateDeclaration} from "@uirouter/angular";
import {AmEscalation} from './amEscalation.component';

export const amEscalationState: Ng2StateDeclaration = { 
  name: "app.amescalation",
  url: "/amescalation",
  component: AmEscalation,
  abstract: true
};