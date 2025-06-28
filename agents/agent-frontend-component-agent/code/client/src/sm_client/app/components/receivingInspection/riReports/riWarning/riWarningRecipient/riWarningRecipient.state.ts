import { Ng2StateDeclaration } from "@uirouter/angular";
import { RiWarningRecipient } from "./riWarningRecipient.component";

export const riWarningRecipientState : Ng2StateDeclaration = {
    name: 'app.riwarning.riwarningrecipient',
    url: '/riwarningrecipient',
    component: RiWarningRecipient,
}