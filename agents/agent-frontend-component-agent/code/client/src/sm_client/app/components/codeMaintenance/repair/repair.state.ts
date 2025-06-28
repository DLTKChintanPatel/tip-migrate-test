import {Ng2StateDeclaration} from "@uirouter/angular";
import {Repair} from './repair.component';

export const repairState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.repair",
  url: "/repair",
  component: Repair,
  abstract: true
};