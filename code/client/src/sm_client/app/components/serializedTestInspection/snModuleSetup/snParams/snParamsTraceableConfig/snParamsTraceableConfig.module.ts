import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
// import { SnParamsTraceableConfigReportModule } from './snParamsTraceableConfig.component';
import { SnParamsTraceableConfig } from './snParamsTraceableConfig.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // SnParamsTraceableConfigReportModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    children: []
  }
]),
        SnParamsTraceableConfig
    ],
})
class SnParamsTraceableConfigModule { }

export { SnParamsTraceableConfigModule };