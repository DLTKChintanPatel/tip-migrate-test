import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChTypeComponent } from "./chType.component";

export const chTypeState: Ng2StateDeclaration = {
    name: 'app.chtype',
    url: '/chtype',
    component: ChTypeComponent,
    abstract: true
}