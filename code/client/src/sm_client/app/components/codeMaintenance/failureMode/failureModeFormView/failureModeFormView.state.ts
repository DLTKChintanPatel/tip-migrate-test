import {Ng2StateDeclaration} from "@uirouter/angular";
import {FailureModeFormView} from './failureModeFormView.component';

export const failureModeFormViewState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.failuremode.failuremodeformview",
  url: "/failuremodeformview",
  component: FailureModeFormView
};