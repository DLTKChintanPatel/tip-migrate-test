import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { cmListState } from "../../changeManagement/cmList/cmList.state";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TipPivotGridModule } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { RskListComponent } from "./rskList.component";
import { rskListState } from "./rskList.state";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        TipPivotGridModule,
        UIRouterModule.forChild({
          states: [
            rskListState
          ]
        }),
    ],
    declarations: [
        RskListComponent
    ],
    exports: [
        RskListComponent
    ]
})
export class RskListModule {}