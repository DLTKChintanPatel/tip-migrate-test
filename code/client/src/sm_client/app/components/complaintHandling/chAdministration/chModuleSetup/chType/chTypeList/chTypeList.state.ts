import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChTypeListComponent } from "./chTypeList.component";

export const chTypeListState: Ng2StateDeclaration = {
    name: 'app.chtype.chtypelist',
    url: '/chtypelist',
    component: ChTypeListComponent
}