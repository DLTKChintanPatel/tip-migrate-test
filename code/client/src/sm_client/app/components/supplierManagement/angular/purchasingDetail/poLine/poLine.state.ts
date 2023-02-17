import { Ng2StateDeclaration } from "@uirouter/angular";
import { PoLine } from "./poLine.component";

export const poLineState : Ng2StateDeclaration = {
    name: 'app.suppliermanagement.angularpurchasingdetail.poline',
    url: '/poline',
    component: PoLine,
}