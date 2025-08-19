import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TcmHostInventory } from "./tcmHostInventory.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { tcmHostInventoryState } from ...;
import { TcmHostInventoryListModule } from "./tcmHostInventoryList/tcmHostInventoryList.module";

@NgModule({
    imports: [
        CommonModule,
        TcmHostInventoryListModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ TcmHostInventory ]
})

export class TcmHostInventoryModule {};