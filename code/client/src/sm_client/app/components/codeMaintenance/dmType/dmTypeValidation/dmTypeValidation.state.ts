import { Ng2StateDeclaration } from "@uirouter/angular";
import { DmTypeValidation } from "./dmTypeValidation.component";

export const dmTypeValidationState: Ng2StateDeclaration = { 
    name: "app.dmtype.dmtypevalidation",
    url: "/dmtypevalidation",
    component: DmTypeValidation,
};