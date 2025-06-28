import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeListComponent } from "./fmeList.component";

export const fmeListState: Ng2StateDeclaration = {
    name: 'app.failuremodeeffects.fmelist',
    url: '/fmelist',
    component: FmeListComponent,
    params:   {
        "data": null
    }
}