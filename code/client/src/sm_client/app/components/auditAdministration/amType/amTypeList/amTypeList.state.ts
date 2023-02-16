import { Ng2StateDeclaration } from "@uirouter/angular";
import { AmTypeListComponent } from "./amTypeList.component";

export const amTypeListState: Ng2StateDeclaration = {
    name: 'app.amtype.amtypelist',
    url: '/amtypelist',
    component: AmTypeListComponent
}