import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeProcessingComponent } from "./fmeProcessing.component";

export const fmeProcessingState: Ng2StateDeclaration = {
    name: 'app.failuremodeeffects.fmeprocessing',
    url: '/fmeprocessing',
    component: FmeProcessingComponent
}