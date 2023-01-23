import {Ng2StateDeclaration} from "@uirouter/angular";
import {Activation} from './activation.component';

export const activationState: Ng2StateDeclaration = {
    name: "app.imsetup.activation",
    url: "/activation",
    component: Activation
};