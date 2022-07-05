import {Ng2StateDeclaration} from "@uirouter/angular";
import {ChangePriorityQuery} from './changePriorityQuery.component';

export const changePriorityQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.changepriority.changepriorityquery",
  url: "/changepriorityquery",
  component: ChangePriorityQuery
};