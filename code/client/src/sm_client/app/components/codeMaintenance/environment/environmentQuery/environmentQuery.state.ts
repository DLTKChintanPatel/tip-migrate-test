import {Ng2StateDeclaration} from "@uirouter/angular";
import {EnvironmentQuery} from './environmentQuery.component';

export const environmentQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.environment.environmentquery",
  url: "/environmentquery",
  component: EnvironmentQuery
};