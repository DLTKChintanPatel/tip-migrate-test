import {Ng2StateDeclaration} from "@uirouter/angular";
import {CmVoid} from './cmVoid.component';

export const cmVoidState: Ng2StateDeclaration = { 
  name: "app.cmvoid",
  url: "/cmvoid",
  component: CmVoid,
  abstract: true
};