import {Ng2StateDeclaration} from "@uirouter/angular";
import {Sampling} from './sampling.component';

export const samplingState: Ng2StateDeclaration = { 
  name: "app.riparameters.sampling",
  url: "/sampling",
  component: Sampling
};