import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { SnParamsTraceableConfig } from "./snParamsTraceableConfig.component";
import { SnParamsTraceableConfigDetailsModule } from "./snParamsTraceableConfigDetails/snParamsTraceableConfigDetails.module";
// import { SnParamsTraceableConfigReportModule } from './snParamsTraceableConfig.component';

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      SnParamsTraceableConfigDetailsModule,
      // SnParamsTraceableConfigReportModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ SnParamsTraceableConfig ],
  })
  @NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class SnParamsTraceableConfigModule { }

export { SnParamsTraceableConfigModule };