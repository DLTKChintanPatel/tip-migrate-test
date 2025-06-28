import { Ng2StateDeclaration } from "@uirouter/angular";
import { TcmHostInventoryList } from "./tcmHostInventoryList.component";

export const tcmHostInventoryListState : Ng2StateDeclaration = {
    name: 'app.tcmhostinventory.tcmhostinventorylist',
    url: '/tcmhostinventorylist',
    component: TcmHostInventoryList,
}
