import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { dmListState } from "./dmList.state";
import { DmList } from "./dmList.component";
import { TipPivotGridModule } from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { QueryBuilderModule } from "../../../tipBasicComponents/query-builder/query-builder.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      TipPivotGridModule,
      QueryBuilderModule,
      UIRouterModule.forChild({
        states: [
          dmListState
        ]
      }),
    ],
    declarations: [ DmList ],
  })
  export class DmListModule { }