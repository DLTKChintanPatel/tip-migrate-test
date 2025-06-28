import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaTypeActivation } from "./activation.component";

export const caTypeActivationState: Ng2StateDeclaration = { 
  name: "app.catype.activation",
  url: "/activation",
  component: CaTypeActivation
};