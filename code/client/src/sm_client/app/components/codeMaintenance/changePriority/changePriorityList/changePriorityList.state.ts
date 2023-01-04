import {Ng2StateDeclaration} from "@uirouter/angular";
import {ChangePriorityList} from './changePriorityList.component';

export const changePriorityListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.changepriority.changeprioritylist",
  url: "/changeprioritylist",
  component: ChangePriorityList
};