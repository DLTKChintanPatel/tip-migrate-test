import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { purchasingDetailState } from './purchasingDetail.state';
import { PurchasingDetail } from "./purchasingDetail.component";
import { QueryBuildModule } from "./queryBuild/queryBuild.module";
import { ShipmentsModule } from "./shipments/shipments.module";
import { ReceiptsModule } from "./receipts/receipts.module";
import { PoLineModule } from "./poLine/poLine.module";
import { GridViewModule } from "./gridView/gridView.module";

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
        GridViewModule
    ],
    declarations: [ PurchasingDetail ]
})

export class PurchasingDetailModule {};