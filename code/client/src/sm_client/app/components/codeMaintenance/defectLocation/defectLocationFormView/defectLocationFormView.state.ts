import {Ng2StateDeclaration} from "@uirouter/angular";
import {DefectLocationFormView} from './defectLocationFormView.component';

export const defectLocationFormViewState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.codemaintenance.defectlocation.defectlocationformview",
  url: "/defectlocationformview",
  component: DefectLocationFormView
};