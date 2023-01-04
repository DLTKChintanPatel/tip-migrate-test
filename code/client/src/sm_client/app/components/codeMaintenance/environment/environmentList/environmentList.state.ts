import {Ng2StateDeclaration} from "@uirouter/angular";
import {EnvironmentList} from './environmentList.component';

export const environmentListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.environment.environmentlist",
  url: "/environmentlist",
  component: EnvironmentList
};