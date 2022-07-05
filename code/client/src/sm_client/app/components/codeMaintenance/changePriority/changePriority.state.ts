import {Ng2StateDeclaration} from "@uirouter/angular";
import {ChangePriority} from './changePriority.component';

export const changePriorityState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.changepriority",
  url: "/changepriority",
  component: ChangePriority,
  abstract: true
};