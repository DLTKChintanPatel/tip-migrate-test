import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeTypeUiConfigComponent } from './fmeTypeUiConfig.component';

export const fmeTypeUiConfigState: Ng2StateDeclaration = { 
  name: "app.fmetype.fmetypeuiconfig",
  url: "/fmetypeuiconfig",
  component: FmeTypeUiConfigComponent,
  abstract: true
};