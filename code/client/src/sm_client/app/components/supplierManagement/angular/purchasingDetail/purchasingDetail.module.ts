import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { purchasingDetailState } from './purchasingDetail.state';
import { PurchasingDetail } from "./purchasingDetail.component";
import { QueryBuildModule } from "./queryBuild/queryBuild.module";
import { ShipmentsModule } from "./shipments/shipments.module";
import { ReceiptsModule } from "./receipts/receipts.module";
import { PoLineModule } from "./poLine/poLine.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { GridViewModule } from "./gridView/gridView.module";
import { FormsModule } from "@angular/forms";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                purchasingDetailState
            ]
        }),
        QueryBuildModule,
        ShipmentsModule,
        ReceiptsModule,
        PoLineModule,
        GridViewModule,
        GridModule,
        FormsModule
    ],
    declarations: [ PurchasingDetail ]
})

export class PurchasingDetailModule {};