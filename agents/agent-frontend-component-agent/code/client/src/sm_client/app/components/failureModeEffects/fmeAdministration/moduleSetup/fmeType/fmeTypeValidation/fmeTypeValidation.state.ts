import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeTypeValidationComponent } from "./fmeTypeValidation.component";

export const fmeTypeValidationState: Ng2StateDeclaration = {
    name: 'app.fmetype.fmetypevalidation',
    url: '/fmetypevalidation',
    component: FmeTypeValidationComponent
}