import { Ng2StateDeclaration } from "@uirouter/angular";
import { WarehouseList } from "./warehouseList.component";

export const warehouseListState : Ng2StateDeclaration = {
    name: 'app.codemaintenance.warehouse.warehouselist',
    url: '/warehouselist',
    component: WarehouseList,
}