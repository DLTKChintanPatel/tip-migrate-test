import { Ng2StateDeclaration } from "@uirouter/angular";
import { GridView } from "./gridView.component";

export const gridViewState : Ng2StateDeclaration = {
    name: 'app.suppliermanagement.purchasingdetail.gridview',
    url: '/gridview',
    component: GridView,
}