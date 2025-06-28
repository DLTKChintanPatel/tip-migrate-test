import { Ng2StateDeclaration } from "@uirouter/angular";
import { SnParamsValidation } from "./snParamsValidation.component";

export const snParamsValidationState: Ng2StateDeclaration = { 
    name: "app.snparams.snparamsvalidation",
    url: "/snparamsvalidation",
    component: SnParamsValidation,
};