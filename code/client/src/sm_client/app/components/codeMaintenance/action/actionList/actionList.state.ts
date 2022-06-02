import {Ng2StateDeclaration} from "@uirouter/angular";
import {ActionList} from './actionList.component';

export const ActionListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.action.actionlist",
  url: "/actionlist",
  component: ActionList
};