import {Ng2StateDeclaration} from "@uirouter/angular";
import {EnvironmentFormView} from './environmentFormView.component';

export const environmentFormViewState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.environment.environmentformview",
  url: "/environmentformview",
  component: EnvironmentFormView
};