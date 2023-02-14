import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TipPivotGridModule } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { ChListComponent } from "./chList.component";
import { chListState } from "./chList.state";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        TipPivotGridModule,
        FormsModule,
        UIRouterModule.forChild({
          states: [
            chListState
          ]
        }),
    ],
    declarations: [
        ChListComponent
    ],
    exports: [
        ChListComponent
    ]
})
export class ChListModule {}