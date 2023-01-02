import { Ng2StateDeclaration } from "@uirouter/angular";
import { Warehouse } from "./warehouse.component";

export const warehouseState : Ng2StateDeclaration = {
    name: 'app.codemaintenance.warehouse',
    url: '/warehouse',
    component: Warehouse,
    abstract: true
}