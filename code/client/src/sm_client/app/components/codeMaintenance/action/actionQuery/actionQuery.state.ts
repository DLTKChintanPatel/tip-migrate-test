import {Ng2StateDeclaration} from "@uirouter/angular";
import {ActionQuery} from './actionQuery.component';

export const actionQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.action.actionquery",
  url: "/actionquery",
  component: ActionQuery
};