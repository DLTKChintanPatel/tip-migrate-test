import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { viewMonthlyResultsState } from ...;
import { ViewMonthlyResults } from "./viewMonthlyResults.component";
import { VmrQueryBuildModule } from "./vmrQueryBuild/vmrQueryBuild.module";
import { SupplierGridViewModule } from "./supplierGridView/supplierGridView.module";
import { BySupplierModule } from "./bySupplier/bySupplier.module";
import { ByPartNumberModule } from "./byPartNumber/byPartNumber.module";
import { ByCommodityCodeModule } from "./byCommodityCode/byCommodityCode.module";
import { FormsModule } from "@angular/forms";


@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        VmrQueryBuildModule,SupplierGridViewModule,
        BySupplierModule,
        ByPartNumberModule,
        ByCommodityCodeModule,
        FormsModule
    ],
    declarations: [ ViewMonthlyResults ]
})

export class ViewMonthlyResultsModule {};