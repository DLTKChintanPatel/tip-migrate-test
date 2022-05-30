import {Ng2StateDeclaration} from "@uirouter/angular";
import {ActionQuery} from './actionQuery.component';

export const ActionQueryState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.codemaintenance.action.actionquery",
  url: "/actionquery",
  component: ActionQuery
};