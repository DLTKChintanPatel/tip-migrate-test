import { Ng2StateDeclaration } from "@uirouter/angular";
import { RskTypeUiConfigComponent } from "./uiConfig.component";

export const rskTypeUiConfigState: Ng2StateDeclaration = {
  name: "app.rsktype.rsktypeuiconfig",
  url: "/rsktypeuiconfig",
  component: RskTypeUiConfigComponent,
  abstract: true
};