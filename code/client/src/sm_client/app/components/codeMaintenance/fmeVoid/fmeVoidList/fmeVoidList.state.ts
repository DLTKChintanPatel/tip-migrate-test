import {Ng2StateDeclaration} from "@uirouter/angular";
import {FmeVoidList} from './fmeVoidList.component';

export const fmeVoidListState: Ng2StateDeclaration = { 
  name: "app,fmevoid.fmevoidlist",
  url: "/fmevoidlist",
  component: FmeVoidList
};