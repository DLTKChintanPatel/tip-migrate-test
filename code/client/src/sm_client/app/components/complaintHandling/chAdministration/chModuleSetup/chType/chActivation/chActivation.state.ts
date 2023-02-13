import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChActivationComponent } from "./chActivation.component";

export const chActivationState: Ng2StateDeclaration = {
    name: 'app.chtype.chactivation',
    url: '/chactivation',
    component: ChActivationComponent
}