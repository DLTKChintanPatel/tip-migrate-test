import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcTypeSetupActivation } from './ncTypeSetupActivation.component';

export const ncTypeSetupActivationState: Ng2StateDeclaration = { 
  name: "app.nctypesetup.nctypesetupactivation",
  url: "/nctypesetup/nctypesetupactivation",
  component: NcTypeSetupActivation,
  abstract: true
};