import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChDefaultsComponent } from "./chDefaults.component";

export const chDefaultsState: Ng2StateDeclaration = {
    name: 'app.chtype.chdefaults',
    url: '/chdefaults',
    component: ChDefaultsComponent
}