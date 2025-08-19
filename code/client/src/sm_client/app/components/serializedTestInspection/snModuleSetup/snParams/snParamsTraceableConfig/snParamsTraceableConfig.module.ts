import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { snParamsTraceableConfigState } from ...;
import { SnParamsTraceableConfig } from "./snParamsTraceableConfig.component";
import { SnParamsTraceableConfigDetailsModule } from "./snParamsTraceableConfigDetails/snParamsTraceableConfigDetails.module";
import { SnParamsTraceableConfigReportModule } from "./snParamsTraceableConfigReport/snParamsTraceableConfigReport.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      SnParamsTraceableConfigDetailsModule,
      SnParamsTraceableConfigReportModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ SnParamsTraceableConfig ],
  })
  class SnParamsTraceableConfigModule { }
  
