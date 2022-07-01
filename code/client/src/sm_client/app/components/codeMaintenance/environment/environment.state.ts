import {Ng2StateDeclaration} from "@uirouter/angular";
import {Environment} from './environment.component';

export const environmentState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.environment",
  url: "/environment",
  component: Environment,
  abstract: true
};