import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaTypeValidation } from "./validation.component";

export const caTypeValidationState: Ng2StateDeclaration = { 
  name: "app.catype.validation",
  url: "/validation",
  component: CaTypeValidation
};