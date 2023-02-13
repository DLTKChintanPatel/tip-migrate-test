import {Ng2StateDeclaration} from "@uirouter/angular";
import {Activation} from './activation.component';

export const activationState: Ng2StateDeclaration = { 
  name: "app.riparameters.activation",
  url: "/activation",
  component: Activation
};