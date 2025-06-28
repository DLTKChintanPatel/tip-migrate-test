import { Ng2StateDeclaration } from "@uirouter/angular";
import { GtTypeValidation } from "./gtTypeValidation.component";

export const gtTypeValidationState: Ng2StateDeclaration = { 
    name: "app.gttype.gttypevalidation",
    url: "/gttypevalidation",
    component: GtTypeValidation,
};