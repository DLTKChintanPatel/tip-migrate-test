import { Ng2StateDeclaration } from "@uirouter/angular";
import { GtTypeUiConfig } from './gtTypeUiConfig.component';

export const gtTypeUiConfigState: Ng2StateDeclaration = { 
  name: "app.gttype.gttypeuiconfig",
  url: "/gttype/gttypeuiconfig",
  component: GtTypeUiConfig,
  abstract: true
};