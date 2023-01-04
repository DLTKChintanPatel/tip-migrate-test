import {Ng2StateDeclaration} from "@uirouter/angular";
import {CaVoid} from './caVoid.component';

export const caVoidState: Ng2StateDeclaration = { 
  name: "app.cavoid",
  url: "/cavoid",
  component: CaVoid,
  abstract: true
};