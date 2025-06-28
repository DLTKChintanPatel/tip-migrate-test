import {Ng2StateDeclaration} from "@uirouter/angular";
import { ConfigurationInterfaceComponent } from "./configurationInterface.component";

export const configurationInterfaceState: Ng2StateDeclaration = {
  name: "app.configurationinterface",
  url: "/configurationinterface",
  component: ConfigurationInterfaceComponent,
  abstract: true,
  params:   {
    "listData":        null,
    "agentData":       null,
    "currentBuRecord": null
},
};