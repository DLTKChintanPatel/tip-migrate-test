import {Ng2StateDeclaration} from "@uirouter/angular";
import {DefectCodeFormView} from './defectCodeFormView.component';

export const defectCodeFormViewState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.codemaintenance.defectcode.defectcodeformview",
  url: "/defectcodeformview",
  component: DefectCodeFormView
};