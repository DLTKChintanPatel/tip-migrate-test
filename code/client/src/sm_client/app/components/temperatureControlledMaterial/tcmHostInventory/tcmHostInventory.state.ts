import { Ng2StateDeclaration } from "@uirouter/angular";
import { TcmHostInventory } from "./tcmHostInventory.component";

export const tcmHostInventoryState : Ng2StateDeclaration = {
    name: 'app.tcmhostinventory',
    url: '/tcmhostinventory',
    component: TcmHostInventory,
    abstract: true
}
