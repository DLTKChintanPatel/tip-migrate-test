import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { viewMonthlyResultsState } from './viewMonthlyResults.state';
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
        UIRouterModule.forChild({
            states: [
                viewMonthlyResultsState
            ]
        }),
        GenericCodeMaintenanceTabsModule,
        VmrQueryBuildModule,
        SupplierGridViewModule,
        BySupplierModule,
        ByPartNumberModule,
        ByCommodityCodeModule,
        FormsModule
    ],
    declarations: [ ViewMonthlyResults ]
})

export class ViewMonthlyResultsModule {};