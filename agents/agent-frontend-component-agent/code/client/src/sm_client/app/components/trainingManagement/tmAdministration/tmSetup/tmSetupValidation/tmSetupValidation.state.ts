import { Ng2StateDeclaration } from "@uirouter/angular";
import { TmSetupValidation } from "./tmSetupValidation.component";

export const tmSetupValidationState : Ng2StateDeclaration = {
    name: 'app.trainingmanagement.tmsetup.tmsetupvalidation',
    url: '/tmsetupvalidation',
    component: TmSetupValidation,
}