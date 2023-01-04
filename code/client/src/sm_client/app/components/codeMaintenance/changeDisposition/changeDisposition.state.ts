import {Ng2StateDeclaration} from "@uirouter/angular";
import {ChangeDisposition} from './changeDisposition.component';

export const changeDispositionState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.changedisposition",
  url: "/changedisposition",
  component: ChangeDisposition,
  abstract: true
};