import {Ng2StateDeclaration} from "@uirouter/angular";
import { ApqVoid }  from './apqVoid.component';

export const apqVoidState: Ng2StateDeclaration = { 
  name: "app.apqvoid",
  url: "/apqvoid",
  component: ApqVoid,
  abstract: true
};