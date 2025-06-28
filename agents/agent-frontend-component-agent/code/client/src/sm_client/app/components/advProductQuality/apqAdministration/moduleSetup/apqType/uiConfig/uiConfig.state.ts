import { Ng2StateDeclaration } from "@uirouter/angular";
import { ApqTypeUiConfig } from './uiConfig.component';

export const apqTypeUiConfigState: Ng2StateDeclaration = { 
  name: "app.apqtype.apqtypeuiconfig",
  url: "/apqtypeuiconfig",
  component: ApqTypeUiConfig,
  abstract: true
};