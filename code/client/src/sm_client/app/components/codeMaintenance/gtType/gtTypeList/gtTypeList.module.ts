import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GtTypeList } from "./gtTypeList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { gtTypeListState } from ...;
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { DownloadModuleTypeSettingsModule } from "../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      DownloadModuleTypeSettingsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ GtTypeList ],
  })
  class GtTypeListModule { }
  
  export { GtTypeListModule };