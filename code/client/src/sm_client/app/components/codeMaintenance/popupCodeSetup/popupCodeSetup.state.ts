import { Ng2StateDeclaration } from "@uirouter/angular";
import { PopupCodeSetup } from "./popupCodeSetup.component";

export const popupCodeSetupState : Ng2StateDeclaration = {
    name: 'app.codemaintenance.popupcodesetup',
    url: '/popupcodesetup',
    component: PopupCodeSetup,
}