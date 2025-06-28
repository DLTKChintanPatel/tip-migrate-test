import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { CmTypeListComponent } from "./cmTypeList.component";
import { cmTypeListState } from "./cmTypeList.state";
import { DownloadModuleTypeSettingsModule } from "../../../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    GridModule,
    CommonModule,
    DownloadModuleTypeSettingsModule,
    UIRouterModule.forChild({
      states: [ cmTypeListState ],
    }),
  ],
  declarations: [ CmTypeListComponent ],
})
class CmTypeListModule { }

export { CmTypeListModule };
