import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { apqTypeListState } from ...;
import { ApqTypeList } from './apqTypeList.component';
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { DownloadModuleTypeSettingsModule } from "src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.module";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    GridModule,
    CommonModule,
    DownloadModuleTypeSettingsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ApqTypeList]
})
class ApqTypeListModule { }

export { ApqTypeListModule };
