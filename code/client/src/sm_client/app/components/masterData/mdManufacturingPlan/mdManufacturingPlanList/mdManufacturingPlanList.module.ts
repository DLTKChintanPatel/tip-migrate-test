// LINT_TAG 5242FA6317C43D56E56FB1461B555EA077AD7B3F27C5FDC100EF32A5CBBBEC0A

'use strict';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { MdManufacturingPlanListComponent } from "./mdManufacturingPlanList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { mdManufacturingPlanListState } from ...;
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../../tipBasicComponents/query-builder/query-builder.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      QueryBuilderModule,
      //child modules
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [MdManufacturingPlanListComponent]
  })

class MdManufacturingPlanListModule { }

export { MdManufacturingPlanListModule };

