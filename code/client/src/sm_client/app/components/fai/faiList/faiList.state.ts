import { Ng2StateDeclaration } from "@uirouter/angular";
import { FaiListComponent } from "./faiList.component";

export const faiListState: Ng2StateDeclaration = {
    name: 'app.fai.failist',
    url: '/failist',
    component: FaiListComponent,
}