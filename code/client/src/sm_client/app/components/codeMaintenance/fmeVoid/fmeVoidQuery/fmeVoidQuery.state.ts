import {Ng2StateDeclaration} from "@uirouter/angular";
import {FmeVoidQuery} from './fmeVoidQuery.component';

export const fmeVoidQueryState: Ng2StateDeclaration = { 
  name: "app.fmevoid.fmevoidquery",
  url: "/fmevoidquery",
  component: FmeVoidQuery
};