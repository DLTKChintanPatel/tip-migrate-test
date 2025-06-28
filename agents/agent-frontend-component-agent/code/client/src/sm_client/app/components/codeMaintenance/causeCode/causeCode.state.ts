import {Ng2StateDeclaration} from "@uirouter/angular";
import {CauseCode} from './causeCode.component';

export const causeCodeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.causecode",
  url: "/causecode",
  component: CauseCode,
  abstract: true
};