import {Ng2StateDeclaration} from "@uirouter/angular";
import {CauseCodeFormView} from './causeCodeFormView.component';

export const causeCodeFormViewState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.causecode.causecodeformview",
  url: "/causecodeformview",
  component: CauseCodeFormView
};