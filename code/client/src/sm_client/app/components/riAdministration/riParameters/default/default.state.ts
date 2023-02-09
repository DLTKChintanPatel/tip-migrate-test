import {Ng2StateDeclaration} from "@uirouter/angular";
import {Default} from './default.component';

export const defaultState: Ng2StateDeclaration = { 
  name: "app.riparameters.default",
  url: "/default",
  component: Default
};