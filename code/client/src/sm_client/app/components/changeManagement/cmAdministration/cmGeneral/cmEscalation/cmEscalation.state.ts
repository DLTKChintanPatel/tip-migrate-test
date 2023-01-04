import {Ng2StateDeclaration} from "@uirouter/angular";
import {CmEscalation} from './cmEscalation.component';

export const cmEscalationState: Ng2StateDeclaration = { 
  name: "app.cmescalation",
  url: "/cmescalation",
  component: CmEscalation,
  abstract: true
};