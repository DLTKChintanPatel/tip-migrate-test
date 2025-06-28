import {Ng2StateDeclaration} from "@uirouter/angular";
import {ApqEscalation} from './apqEscalation.component';

export const apqEscalationState: Ng2StateDeclaration = { 
  name: "app.apqescalation",
  url: "/apqescalation",
  component: ApqEscalation,
  abstract: true
};