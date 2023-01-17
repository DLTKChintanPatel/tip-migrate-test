import { Ng2StateDeclaration } from "@uirouter/angular";
import { RiWarning } from "./riWarning.component";

export const riWarningState : Ng2StateDeclaration = {
    name: 'app.riwarning',
    url: '/riwarning',
    component: RiWarning,
    abstract: true,
}