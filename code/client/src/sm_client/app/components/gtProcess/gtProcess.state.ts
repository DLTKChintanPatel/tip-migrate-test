import {Ng2StateDeclaration} from "@uirouter/angular";
import {GtProcess} from './gtProcess.component';

export const gtProcessState: Ng2StateDeclaration = { 
  name: "app.gtprocess",
  url: "/gtprocess",
  params: {
    "accessType": null,
  },
  component: GtProcess,
  abstract: true
};