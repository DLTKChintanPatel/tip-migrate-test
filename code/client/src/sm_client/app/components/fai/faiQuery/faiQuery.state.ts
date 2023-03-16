import { Ng2StateDeclaration } from "@uirouter/angular";
import { FaiQueryComponent } from "./faiQuery.component";

export const faiQueryState: Ng2StateDeclaration = {
    name: 'app.fai.faiquery',
    url: '/faiquery',
    component: FaiQueryComponent,
}