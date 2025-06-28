import {Ng2StateDeclaration} from "@uirouter/angular";
import {Validation} from './validation.component';

export const validationState: Ng2StateDeclaration = { 
  name: "app.riparameters.validation",
  url: "/validation",
  component: Validation
};