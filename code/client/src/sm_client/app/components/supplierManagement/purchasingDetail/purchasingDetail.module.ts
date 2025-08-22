import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { PurchasingDetail } from "./purchasingDetail.component";
import { QueryBuildModule } from "./queryBuild/queryBuild.module";
import { ShipmentsModule } from "./shipments/shipments.module";
import { ReceiptsModule } from "./receipts/receipts.module";
import { PoLineModule } from "./poLine/poLine.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { GridViewModule } from "./gridView/gridView.module";
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        QueryBuildModule, ShipmentsModule,
        ReceiptsModule,
        PoLineModule,
        GridViewModule,
        GridModule,
        FormsModule,
        PurchasingDetail
    ],
})

export class PurchasingDetailModule {};