import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { SnParamsTraceableConfigReport } from "./snParamsTraceableConfigReport.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    declarations: [SnParamsTraceableConfigReport],imports: [
        CommonModule,
        FormsModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
  
  ],
})
  @NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class SnParamsTraceableConfigReportModule { }

export { SnParamsTraceableConfigReportModule };