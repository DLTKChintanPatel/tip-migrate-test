import {Ng2StateDeclaration} from "@uirouter/angular";
import {SfeWorkOrderPriorityList} from './sfeWorkOrderPriorityList.component';

export const sfeWorkOrderPriorityListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.sfeworkorderpriority.sfeworkorderprioritylist",
  url: "/sfeworkorderprioritylist",
  component: SfeWorkOrderPriorityList
};