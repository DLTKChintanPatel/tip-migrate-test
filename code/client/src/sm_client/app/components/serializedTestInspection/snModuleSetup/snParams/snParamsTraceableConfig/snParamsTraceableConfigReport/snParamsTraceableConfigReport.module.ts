import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { SnParamsTraceableConfigReport } from "./snParamsTraceableConfigReport.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { snParamsTraceableConfigReportState } from ...;
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";

@NgModule({
    declarations: [SnParamsTraceableConfigReport],
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
})
  class SnParamsTraceableConfigReportModule { }
  
