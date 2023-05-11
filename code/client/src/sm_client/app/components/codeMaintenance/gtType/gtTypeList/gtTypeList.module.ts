import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GtTypeList } from "./gtTypeList.component";
import { gtTypeListState } from "./gtTypeList.state";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { DownloadModuleTypeSettingsModule } from "../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      DownloadModuleTypeSettingsModule,
      UIRouterModule.forChild({
        states: [
            gtTypeListState
        ]
      })
    ],
    declarations: [ GtTypeList ],
  })
  class GtTypeListModule { }
  
  export { GtTypeListModule };