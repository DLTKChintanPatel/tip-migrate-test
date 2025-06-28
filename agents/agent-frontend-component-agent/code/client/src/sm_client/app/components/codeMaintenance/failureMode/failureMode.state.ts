import {Ng2StateDeclaration} from "@uirouter/angular";
import {FailureMode} from './failureMode.component';

export const failureModeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.failuremode",
  url: "/failuremode",
  component: FailureMode,
  abstract: true
};