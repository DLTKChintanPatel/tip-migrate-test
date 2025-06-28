import {Ng2StateDeclaration} from "@uirouter/angular";
import {ActionFormView} from './actionFormView.component';

export const actionFormViewState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.action.actionformview",
  url: "/actionformview",
  component: ActionFormView
};