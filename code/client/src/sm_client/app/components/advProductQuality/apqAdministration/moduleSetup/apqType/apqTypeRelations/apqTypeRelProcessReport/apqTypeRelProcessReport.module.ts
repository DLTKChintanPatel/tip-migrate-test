import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";

import { ApqTypeRelProcessReport } from './apqTypeRelProcessReport.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { apqTypeRelProcessReportState } from ...;
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ApqTypeRelProcessReport],
  
})
class ApqTypeRelProcessReportModule { }

export { ApqTypeRelProcessReportModule };
