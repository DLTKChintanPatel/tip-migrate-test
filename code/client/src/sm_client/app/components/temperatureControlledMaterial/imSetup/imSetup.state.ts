import {Ng2StateDeclaration} from "@uirouter/angular";
import {ImSetup} from './imSetup.component';

export const imSetupState: Ng2StateDeclaration = {
    name: "app.imsetup",
    url: "/imsetup",
    component: ImSetup,
    abstract: true
};