import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcTypeSetupValidation } from './ncTypeSetupValidation.component';

export const ncTypeSetupValidationState: Ng2StateDeclaration = { 
  name: "app.nctypesetup.nctypesetupvalidation",
  url: "/validation",
  component: NcTypeSetupValidation
};