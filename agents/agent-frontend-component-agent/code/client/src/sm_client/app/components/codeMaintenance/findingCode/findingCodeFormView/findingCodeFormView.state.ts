import {Ng2StateDeclaration} from "@uirouter/angular";
import {FindingCodeFormView} from './findingCodeFormView.component';

export const findingCodeFormViewState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.findingcode.findingcodeformview",
  url: "/findingcodeformview",
  component: FindingCodeFormView
};