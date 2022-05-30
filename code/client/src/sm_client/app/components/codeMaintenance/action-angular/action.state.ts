import {Ng2StateDeclaration} from "@uirouter/angular";
import {Action} from './action.component';

export const actionState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.codemaintenance.action",
  url: "/action",
  component: Action,
  abstract: true
};