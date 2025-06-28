import { Ng2StateDeclaration } from "@uirouter/angular";
import { FailureModeEffectsComponent } from "./failureModeEffects.component";

export const failureModeEffectsState: Ng2StateDeclaration = {
    name: 'app.failuremodeeffects',
    url: '/failuremodeeffects',
    component: FailureModeEffectsComponent,
    abstract: true
}