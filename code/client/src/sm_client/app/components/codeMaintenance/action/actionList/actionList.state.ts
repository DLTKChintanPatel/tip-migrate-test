import {Ng2StateDeclaration} from "@uirouter/angular";
import {ActionList} from './actionList.component';

export const actionListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.action.actionlist",
  url: "/actionlist",
  component: ActionList
};