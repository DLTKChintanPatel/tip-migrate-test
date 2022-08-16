import { Ng2StateDeclaration } from "@uirouter/angular";
import { WarehousePartNumber } from "./warehousePartNumber.component";

export const warehousePartNumberState : Ng2StateDeclaration = {
    name: 'app.codemaintenance.warehouse.warehousepartnumber',
    url: '/warehousepartnumber',
    component: WarehousePartNumber,
}