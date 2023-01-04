import {Ng2StateDeclaration} from "@uirouter/angular";
import {CorrectiveActionCode} from './correctiveActionCode.component';
 
export const correctiveActionCodeState: Ng2StateDeclaration = {
  name: "app.codemaintenance.correctiveactioncode",
  url: "/correctiveactioncode",
  component: CorrectiveActionCode,
  abstract: true
};