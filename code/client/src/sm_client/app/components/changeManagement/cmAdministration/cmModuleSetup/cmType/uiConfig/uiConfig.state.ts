import { Ng2StateDeclaration } from "@uirouter/angular";
import { CmTypeUiConfig } from './uiConfig.component';

export const cmTypeUiConfigState: Ng2StateDeclaration = { 
  name: "app.cmtype.cmtypeuiconfig",
  url: "/cmtypeuiconfig",
  component: CmTypeUiConfig,
  abstract: true
};