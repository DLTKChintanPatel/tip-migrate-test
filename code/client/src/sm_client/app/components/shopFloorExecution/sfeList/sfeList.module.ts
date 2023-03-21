import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { SfeQueryBuilderModule } from "../../tipBasicComponents/sfe-query-builder/sfe-query-builder.module";
import { TipConditionFormatModule } from "../../tipBasicComponents/tip-condition-format/tip-condition-format.module";
import { SfeListComponent } from "./sfeList.component";
import { sfeListState } from "./sfeList.state";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        SfeQueryBuilderModule,
        FormsModule,
        TipConditionFormatModule,
        UIRouterModule.forChild({
          states: [
            sfeListState
          ]
        }),
    ],
    declarations: [
        SfeListComponent
    ],
    exports: [
        SfeListComponent
    ]
})
export class SfeListModule {}