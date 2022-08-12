import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcTypeSetup } from './ncTypeSetup.component';

export const ncTypeSetupState: Ng2StateDeclaration = { 
  name: "app.nctypesetup",
  url: "/nctypesetup",
  component: NcTypeSetup,
  abstract: true
};