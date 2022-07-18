import {Ng2StateDeclaration} from "@uirouter/angular";
import {AmEscalation} from './amEscalation.component';

export const amEscalationState: Ng2StateDeclaration = { 
  name: "app.amescalation1",
  url: "/amescalation1",
  component: AmEscalation,
  abstract: true
};