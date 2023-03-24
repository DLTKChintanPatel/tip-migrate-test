import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { snParamsTraceableConfigState } from "./snParamsTraceableConfig.state";
import { SnParamsTraceableConfig } from "./snParamsTraceableConfig.component";
import { SnParamsTraceableConfigDetailsModule } from "./snParamsTraceableConfigDetails/snParamsTraceableConfigDetails.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      SnParamsTraceableConfigDetailsModule,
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