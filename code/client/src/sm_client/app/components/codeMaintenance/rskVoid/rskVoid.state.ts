import {Ng2StateDeclaration} from "@uirouter/angular";
import {RskVoid} from './rskVoid.component';

export const rskVoidState: Ng2StateDeclaration = { 
  name: "app.rskvoid",
  url: "/rskvoid",
  component: RskVoid,
  abstract: true
};