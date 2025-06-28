import { Ng2StateDeclaration } from "@uirouter/angular";
import { UiConfiguration } from "./uiConfiguration.component";

export const UiConfigurationState: Ng2StateDeclaration = { 
  name: "app.snparams.snparamsuiconfig",
  url: "/snparamsuiconfig",
  component: UiConfiguration,
  abstract: true
};