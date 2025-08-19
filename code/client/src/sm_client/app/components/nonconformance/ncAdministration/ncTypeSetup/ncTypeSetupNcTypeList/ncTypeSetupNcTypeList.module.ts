import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { ncTypeSetupNcTypeListState } from ...;
import { NcTypeSetupNcTypeList } from './ncTypeSetupNcTypeList.component';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DownloadModuleTypeSettingsModule } from "src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
  imports: [
    GridModule,
    DownloadModuleTypeSettingsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [NcTypeSetupNcTypeList]
})
class NcTypeSetupNcTypeListModule { }

export { NcTypeSetupNcTypeListModule };
