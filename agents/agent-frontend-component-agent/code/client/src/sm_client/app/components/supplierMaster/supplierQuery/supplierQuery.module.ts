import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TipPivotGridModule } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { SupplierQueryComponent } from "./supplierQuery.component";
import { supplierQueryState } from "./supplierQuery.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        QueryBuilderModule,
        TipPivotGridModule,
        UIRouterModule.forChild({
          states: [
            supplierQueryState
          ]
        }),
    ],
    declarations: [
        SupplierQueryComponent
    ],
    exports: [
        SupplierQueryComponent
    ]
})
export class SupplierQueryModule {}