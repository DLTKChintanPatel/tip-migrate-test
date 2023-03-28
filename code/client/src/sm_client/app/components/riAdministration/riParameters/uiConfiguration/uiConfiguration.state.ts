import { Ng2StateDeclaration } from "@uirouter/angular";
import { UiConfiguration } from "./uiConfiguration.component";

export const UiConfigurationState: Ng2StateDeclaration = { 
  name: "app.riparameters.uiconfiguration",
  url: "/uiconfiguration",
  component: UiConfiguration,
  abstract: true
};