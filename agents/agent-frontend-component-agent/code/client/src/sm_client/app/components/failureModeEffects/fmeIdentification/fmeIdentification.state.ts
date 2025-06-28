import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeIdentificationComponent } from "./fmeIdentification.component";

export const fmeIdentificationState: Ng2StateDeclaration = {
    name: 'app.failuremodeeffects.fmeidentification',
    url: '/fmeidentification',
    component: FmeIdentificationComponent
}