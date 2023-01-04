import {Ng2StateDeclaration} from "@uirouter/angular";
import {FmeVoid} from './fmeVoid.component';

export const fmeVoidState: Ng2StateDeclaration = { 
  name: "app.fmevoid",
  url: "/fmevoid",
  component: FmeVoid,
  abstract: true
};