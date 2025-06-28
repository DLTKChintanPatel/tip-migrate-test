import {Ng2StateDeclaration} from "@uirouter/angular";
import {GtProcessIdent} from './gtProcessIdent.component';

export const gtProcessIdentState: Ng2StateDeclaration = { 
  name: "app.gtprocess.gtprocessident",
  url: "/gtprocessident",
  component: GtProcessIdent
};