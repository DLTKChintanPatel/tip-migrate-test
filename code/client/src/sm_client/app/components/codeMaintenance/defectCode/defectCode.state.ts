import {Ng2StateDeclaration} from "@uirouter/angular";
import {DefectCode} from './defectCode.component';

export const defectCodeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.defectcode",
  url: "/defectcode",
  component: DefectCode,
  abstract: true
};