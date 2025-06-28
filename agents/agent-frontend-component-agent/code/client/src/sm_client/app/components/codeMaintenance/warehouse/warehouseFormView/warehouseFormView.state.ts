import { Ng2StateDeclaration } from "@uirouter/angular";
import { WarehouseFormView } from "./warehouseFormView.component";

export const warehouseFormViewState : Ng2StateDeclaration = {
    name: 'app.codemaintenance.warehouse.warehouseformview',
    url: '/warehouseformview',
    component: WarehouseFormView,
}