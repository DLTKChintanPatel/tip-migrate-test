import {Ng2StateDeclaration} from "@uirouter/angular";
import { FindingCode }  from './findingCode.component';

export const findingCodeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.findingcode",
  url: "/findingcode",
  component: FindingCode,
  abstract: true
};