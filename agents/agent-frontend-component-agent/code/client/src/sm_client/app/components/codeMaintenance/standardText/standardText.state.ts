import {Ng2StateDeclaration} from "@uirouter/angular";
import {StandardText} from './standardText.component';

export const standardTextState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.standardtext",
  url: "/standardtext",
  component: StandardText,
  abstract: true
};