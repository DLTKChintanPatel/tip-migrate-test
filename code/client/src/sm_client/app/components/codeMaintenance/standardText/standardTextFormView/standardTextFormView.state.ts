import {Ng2StateDeclaration} from "@uirouter/angular";
import {StandardTextFormView} from './standardTextFormView.component';

export const standardTextFormViewState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.standardtext.standardtextformview",
  url: "/standardtextformview",
  component: StandardTextFormView
};