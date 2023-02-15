import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChTypeUiConfigComponent } from "./chTypeUiConfig.component";

export const chTypeUiConfigState: Ng2StateDeclaration = { 
  name: "app.chtype.chtypeuiconfig",
  url: "/chtypeuiconfig",
  component: ChTypeUiConfigComponent,
  abstract: true
};