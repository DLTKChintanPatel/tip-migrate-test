import {Ng2StateDeclaration} from "@uirouter/angular";
import {StandardClosure} from './standardClosure.component';

export const standardClosureState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.standardclosure",
  url: "/standardclosure",
  component: StandardClosure,
  abstract: true
};