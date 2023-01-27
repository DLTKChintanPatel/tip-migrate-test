import { Ng2StateDeclaration } from "@uirouter/angular";
import { TmSetupComponent } from "./tmSetup.component";

export const tmSetupState : Ng2StateDeclaration = {
    name: 'app.trainingmanagement.tmsetup',
    url: '/tmsetup',
    component: TmSetupComponent,
    abstract: true
}