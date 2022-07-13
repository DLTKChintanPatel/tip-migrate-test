import {Ng2StateDeclaration} from "@uirouter/angular";
import {SourceCodeFormView} from './sourceCodeFormView.component';

export const sourceCodeFormViewState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.sourcecode.sourcecodeformview",
  url: "/sourcecodeformview",
  component: SourceCodeFormView
};