import {Ng2StateDeclaration} from "@uirouter/angular";
import {RiParameters} from './riParameters.component';

export const riParametersState: Ng2StateDeclaration = { 
  name: "app.riparameters",
  url: "/riparameters",
  component: RiParameters,
  abstract: true
};