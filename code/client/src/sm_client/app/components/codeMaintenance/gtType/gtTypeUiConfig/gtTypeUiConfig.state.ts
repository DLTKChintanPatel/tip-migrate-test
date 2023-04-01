import { Ng2StateDeclaration } from "@uirouter/angular";
import { GtTypeUiConfigComponent } from './gtTypeUiConfig.component';

export const gtTypeUiConfigState: Ng2StateDeclaration = { 
  name: "app.gttype.gttypeuiconfig",
  url: "/gttypeuiconfig",
  component: GtTypeUiConfigComponent,
  abstract: true
};