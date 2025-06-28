import { Ng2StateDeclaration } from "@uirouter/angular";
import { TempEmptyGeneric } from "./tempEmptyGeneric.component";

export const tempEmptyGenericState : Ng2StateDeclaration = {
    name: 'app.tempemptyparent.tempemptygeneric',
    url: '/tempemptygeneric',
    component: TempEmptyGeneric,
}