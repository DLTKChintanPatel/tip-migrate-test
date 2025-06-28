import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeTypeListComponent } from "./fmeTypeList.component";

export const fmeTypeListState: Ng2StateDeclaration = {
    name: 'app.fmetype.fmetypelist',
    url: '/fmetypelist',
    component: FmeTypeListComponent
}