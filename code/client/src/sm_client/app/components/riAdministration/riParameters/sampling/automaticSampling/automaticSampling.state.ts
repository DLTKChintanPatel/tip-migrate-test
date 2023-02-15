import {Ng2StateDeclaration} from "@uirouter/angular";
import {AutomaticSampling} from './automaticSampling.component';

export const automaticSamplingState: Ng2StateDeclaration = { 
  name: "app.riparameters.sampling.automatic",
  url: "/automaticsampling",
  component: AutomaticSampling
};