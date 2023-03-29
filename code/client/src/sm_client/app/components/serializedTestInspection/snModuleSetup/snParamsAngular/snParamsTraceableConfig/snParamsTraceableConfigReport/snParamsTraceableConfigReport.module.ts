import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { SnParamsTraceableConfigReport } from "./snParamsTraceableConfigReport.component";
import { snParamsTraceableConfigReportState } from "./snParamsTraceableConfigReport.state";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";

@NgModule({
    declarations: [SnParamsTraceableConfigReport],
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                snParamsTraceableConfigReportState
            ]
        }),
    ]
})
  class SnParamsTraceableConfigReportModule { }
  
  export { SnParamsTraceableConfigReportModule };