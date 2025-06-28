import { Ng2StateDeclaration } from "@uirouter/angular";
import { AmTypeUiConfigComponent } from './amTypeUiConfig.component';

export const amTypeUiConfigState: Ng2StateDeclaration = { 
  name: "app.amtype.amtypeuiconfig",
  url: "/amtypeuiconfig",
  component: AmTypeUiConfigComponent,
  abstract: true
};