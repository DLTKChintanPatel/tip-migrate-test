import { Ng2StateDeclaration } from "@uirouter/angular";
import { TmSetupEscalation } from "./tmSetupEscalation.component";

export const tmSetupEscalation : Ng2StateDeclaration = {
    name: 'app.trainingmanagement.tmsetup.tmsetupescalation',
    url: '/tmsetupescalation',
    component: TmSetupEscalation,
}