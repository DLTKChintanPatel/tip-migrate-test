import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcTypeSetupIntegration } from './ncTypeSetupIntegration.component';

export const ncTypeSetupIntegrationState: Ng2StateDeclaration = { 
  name: "app.nctypesetup.nctypesetupintegration",
  url: "/nctypesetup/nctypesetupintegration",
  component: NcTypeSetupIntegration,
  abstract: true
};