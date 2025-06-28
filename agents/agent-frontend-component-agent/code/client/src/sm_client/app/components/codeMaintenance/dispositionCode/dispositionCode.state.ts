import {Ng2StateDeclaration} from "@uirouter/angular";
import {DispositionCode} from './dispositionCode.component';

export const dispositionCodeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.dispositioncode",
  url: "/dispositioncode",
  component: DispositionCode,
  abstract: true
};