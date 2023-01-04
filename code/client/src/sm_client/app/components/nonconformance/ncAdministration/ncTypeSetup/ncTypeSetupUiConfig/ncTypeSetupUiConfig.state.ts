import { Ng2StateDeclaration } from "@uirouter/angular";
import { NcTypeSetupUiConfig } from './ncTypeSetupUiConfig.component';

export const ncTypeSetupUiConfigState: Ng2StateDeclaration = { 
  name: "app.nctypesetup.nctypesetupuiconfig",
  url: "/nctypesetup/nctypesetupuiconfig",
  component: NcTypeSetupUiConfig,
  abstract: true
};