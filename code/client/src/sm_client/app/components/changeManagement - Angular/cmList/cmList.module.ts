import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TipPivotGridModule } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";

import { CmListComponent } from "./cmList.component";
import { cmListState } from "./cmList.state";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        TipPivotGridModule,
        UIRouterModule.forChild({
          states: [
            cmListState
          ]
        }),
    ],
    declarations: [
        CmListComponent
    ],
    exports: [
        CmListComponent
    ]
})
export class CmListModule {}