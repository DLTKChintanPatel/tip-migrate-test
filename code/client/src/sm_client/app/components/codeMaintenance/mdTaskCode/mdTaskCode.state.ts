import {Ng2StateDeclaration} from "@uirouter/angular";
import {MdTaskCode} from './mdTaskCode.component';

export const mdTaskCodeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.mdtaskcode",
  url: "/mdtaskcode",
  component: MdTaskCode,
  abstract: true
};