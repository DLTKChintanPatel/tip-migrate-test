import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaTypeIntegration } from "./integration.component";

export const caTypeIntegrationState: Ng2StateDeclaration = { 
  name: "app.catype.integration",
  url: "/integration",
  component: CaTypeIntegration
};