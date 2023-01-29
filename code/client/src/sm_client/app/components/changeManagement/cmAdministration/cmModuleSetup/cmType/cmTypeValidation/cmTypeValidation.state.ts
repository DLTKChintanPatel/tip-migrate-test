import { Ng2StateDeclaration } from "@uirouter/angular";
import { CmTypeValidationComponent } from "./cmTypeValidation.component";

export const cmTypeValidationState: Ng2StateDeclaration = {
  name: "app.cmtype.cmtypevalidation",
  url: "/cmtypevalidation",
  component: CmTypeValidationComponent
};