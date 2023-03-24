import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { snParamsTraceableConfigState } from "./snParamsTraceableConfig.state";
import { SnParamsTraceableConfig } from "./snParamsTraceableConfig.component";
import { SnParamsTraceableConfigDetailsModule } from "./snParamsTraceableConfigDetails/snParamsTraceableConfigDetails.module";
import { SnParamsTraceableConfigReportModule } from "./snParamsTraceableConfigReport/snParamsTraceableConfigReport.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      SnParamsTraceableConfigDetailsModule,
      SnParamsTraceableConfigReportModule,
      UIRouterModule.forChild({
        states: [
            snParamsTraceableConfigState
        ]
      })
    ],
    declarations: [ SnParamsTraceableConfig ],
  })
  class SnParamsTraceableConfigModule { }
  
  export { SnParamsTraceableConfigModule };