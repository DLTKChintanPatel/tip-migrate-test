// LINT_TAG 5242FA6317C43D56E56FB1461B555EA077AD7B3F27C5FDC100EF32A5CBBBEC0A

'use strict';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { MdManufacturingPlanListComponent } from "./mdManufacturingPlanList.component";
import { mdManufacturingPlanListState } from "./mdManufacturingPlanList.state";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../../tipBasicComponents/query-builder/query-builder.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      QueryBuilderModule,
      //child modules
      UIRouterModule.forChild({
        states: [
            mdManufacturingPlanListState
        ]
      }),
    ],
    declarations: [MdManufacturingPlanListComponent]
  })

class MdManufacturingPlanListModule { }

export { MdManufacturingPlanListModule };

