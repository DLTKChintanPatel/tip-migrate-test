import {Ng2StateDeclaration} from "@uirouter/angular";
import {DefectLocation} from './defectLocation.component';

export const defectLocationState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.codemaintenance.defectlocation",
  url: "/defectlocation",
  component: DefectLocation,
  abstract: true
};