import { Ng2StateDeclaration } from "@uirouter/angular";
import { AmTypeValidationComponent } from "./amTypeValidation.component";

export const amTypeValidationState: Ng2StateDeclaration = {
    name: 'app.amtype.amtypevalidation',
    url: '/amtypevalidation',
    component: AmTypeValidationComponent
}