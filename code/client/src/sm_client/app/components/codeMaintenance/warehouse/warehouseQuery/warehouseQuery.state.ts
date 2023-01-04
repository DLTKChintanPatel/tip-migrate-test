import { Ng2StateDeclaration } from "@uirouter/angular";
import { WarehouseQuery } from "./warehouseQuery.component";

export const warehouseQueryState : Ng2StateDeclaration = {
    name: 'app.codemaintenance.warehouse.warehousequery',
    url: '/warehousequery',
    component: WarehouseQuery,
}