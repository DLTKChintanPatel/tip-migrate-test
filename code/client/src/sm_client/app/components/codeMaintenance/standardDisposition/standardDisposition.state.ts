import {Ng2StateDeclaration} from "@uirouter/angular";
import {StandardDisposition} from './standardDisposition.component';

export const standardDispositionState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.standarddisposition",
  url: "/standarddisposition",
  component: StandardDisposition,
  abstract: true
};