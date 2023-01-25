import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { MassReassCommForNcCaModule } from "../../common/massReassCommForNcCaAngular/massReassCommForNcCa.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TipConditionFormatModule } from "../../tipBasicComponents/tip-condition-format/tip-condition-format.module";
import { TipPivotGridModule } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { CaListComponent } from "./caList.component";
import { caListState } from "./caList.state";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        FormsModule,
        TipConditionFormatModule,
        TipPivotGridModule,
        MassReassCommForNcCaModule,
        UIRouterModule.forChild({
          states: [
            caListState
          ]
        }),
    ],
    declarations: [
        CaListComponent
    ],
    exports: [
      CaListComponent
    ]
})
export class CaListModule {}