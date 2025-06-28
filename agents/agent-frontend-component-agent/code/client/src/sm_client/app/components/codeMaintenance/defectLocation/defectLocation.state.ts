import {Ng2StateDeclaration} from "@uirouter/angular";
import {DefectLocation} from './defectLocation.component';

export const defectLocationState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.defectlocation",
  url: "/defectlocation",
  component: DefectLocation,
  abstract: true
};