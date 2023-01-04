import {Ng2StateDeclaration} from "@uirouter/angular";
import {NcVoid} from './ncVoid.component';

export const ncVoidState: Ng2StateDeclaration = { 
  name: "app.ncvoid",
  url: "/ncvoid",
  component: NcVoid,
  abstract: true
};