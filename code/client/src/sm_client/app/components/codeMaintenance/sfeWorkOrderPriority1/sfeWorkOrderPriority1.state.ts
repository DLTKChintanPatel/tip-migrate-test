import {Ng2StateDeclaration} from "@uirouter/angular";
import {SfeWorkOrderPriority1} from './sfeWorkOrderPriority1.component';

export const sfeWorkOrderPriority1State: Ng2StateDeclaration = { 
  name: "app.codemaintenance.sfeworkorderpriority",
  url: "/sfeworkorderpriority",
  component: SfeWorkOrderPriority1,
  abstract: true
};