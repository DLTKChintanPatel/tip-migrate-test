import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeEscalationComponent } from "./fmeEscalation.component";

export const fmeEscalationState: Ng2StateDeclaration = {
    name: 'app.fmetype.fmetypenotifications.fmetypeescalation',
    url: '/fmetypeescalation',
    component: FmeEscalationComponent
}