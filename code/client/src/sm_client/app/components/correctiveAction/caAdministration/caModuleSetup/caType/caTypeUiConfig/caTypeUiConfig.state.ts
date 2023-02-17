import { Ng2StateDeclaration } from "@uirouter/angular";
import { CaTypeUiConfig } from "./caTypeUiConfig.component";

export const caTypeUiConfigState: Ng2StateDeclaration = { 
  name: "app.catype.catypeuiconfig",
  url: "/catypeuiconfig",
  component: CaTypeUiConfig,
  abstract: true
};