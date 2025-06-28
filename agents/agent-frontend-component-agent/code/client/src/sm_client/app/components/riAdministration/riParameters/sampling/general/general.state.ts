import {Ng2StateDeclaration} from "@uirouter/angular";
import {General} from './general.component';

export const generalState: Ng2StateDeclaration = { 
  name: "app.riparameters.sampling.general",
  url: "/general",
  component: General
};