import { Ng2StateDeclaration } from "@uirouter/angular";
import { PoLine } from "./poLine.component";

export const poLineState : Ng2StateDeclaration = {
    name: 'app.purchasingdetail.poline',
    url: '/poline',
    component: PoLine,
}