import {Ng2StateDeclaration} from "@uirouter/angular";
import {GtProcess} from './gtProcess.component';

export const gtProcessState: Ng2StateDeclaration = { 
  name: "app.gtprocess",
  url: "/gtprocess",
  component: GtProcess,
  abstract: true
};