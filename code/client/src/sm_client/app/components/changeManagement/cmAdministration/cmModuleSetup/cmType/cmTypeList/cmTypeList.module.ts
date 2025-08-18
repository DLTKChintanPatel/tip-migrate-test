import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { CmTypeListComponent } from "./cmTypeList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { cmTypeListState } from ...;
import { DownloadModuleTypeSettingsModule } from "../../../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    GridModule,
    CommonModule,
    DownloadModuleTypeSettingsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ CmTypeListComponent ],
})
class CmTypeListModule { }

export { CmTypeListModule };
