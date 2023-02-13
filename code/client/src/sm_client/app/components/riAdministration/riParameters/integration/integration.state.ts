import {Ng2StateDeclaration} from "@uirouter/angular";
import {Integration} from './integration.component';

export const integrationState: Ng2StateDeclaration = { 
  name: "app.riparameters.integration",
  url: '/integration',
  component: Integration
};