import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { purchasingDetailState } from ...;
import { PurchasingDetail } from "./purchasingDetail.component";
import { QueryBuildModule } from "./queryBuild/queryBuild.module";
import { ShipmentsModule } from "./shipments/shipments.module";
import { ReceiptsModule } from "./receipts/receipts.module";
import { PoLineModule } from "./poLine/poLine.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { GridViewModule } from "./gridView/gridView.module";
import { FormsModule } from "@angular/forms";

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        QueryBuildModule,ShipmentsModule,
        ReceiptsModule,
        PoLineModule,
        GridViewModule,
        GridModule,
        FormsModule
    ],
    declarations: [ PurchasingDetail ]
})

export class PurchasingDetailModule {};