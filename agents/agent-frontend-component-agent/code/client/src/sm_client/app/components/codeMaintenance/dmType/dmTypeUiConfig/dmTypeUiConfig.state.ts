import { Ng2StateDeclaration } from "@uirouter/angular";
import { DmTypeUiConfig } from './dmTypeUiConfig.component';

export const dmTypeUiConfigState: Ng2StateDeclaration = { 
  name: "app.dmtype.dmtypeuiconfig",
  url: "/dmtype/dmtypeuiconfig",
  component: DmTypeUiConfig,
  abstract: true
};