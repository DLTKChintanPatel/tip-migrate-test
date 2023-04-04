import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TcmHostInventory } from "./tcmHostInventory.component";
import { tcmHostInventoryState } from "./tcmHostInventory.state";
import { TcmHostInventoryListModule } from "./tcmHostInventoryList/tcmHostInventoryList.module";

@NgModule({
    imports: [
        CommonModule,
        TcmHostInventoryListModule,
        UIRouterModule.forChild({
            states: [
                tcmHostInventoryState
            ]
        })
    ],
    declarations: [ TcmHostInventory ]
})

export class TcmHostInventoryModule {};