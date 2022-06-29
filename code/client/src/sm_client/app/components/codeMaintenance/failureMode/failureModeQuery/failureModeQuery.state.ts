import {Ng2StateDeclaration} from "@uirouter/angular";
import {FailureModeQuery} from './failureModeQuery.component';

export const failureModeQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.failuremode.failuremodequery",
  url: "/failuremodequery",
  component: FailureModeQuery
};