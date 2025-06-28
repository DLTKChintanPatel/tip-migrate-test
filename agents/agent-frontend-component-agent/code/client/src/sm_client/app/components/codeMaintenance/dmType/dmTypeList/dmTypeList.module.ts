import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DmTypeList } from "./dmTypeList.component";
import { dmTypeListState } from "./dmTypeList.state";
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
            dmTypeListState
        ]
      })
    ],
    declarations: [ DmTypeList ],
  })
  class DmTypeListModule { }
  
  export { DmTypeListModule };