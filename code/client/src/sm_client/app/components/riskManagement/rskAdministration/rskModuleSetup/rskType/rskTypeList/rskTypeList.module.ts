import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { RskTypeListComponent } from "./rskTypeList.component";
import { rskTypeListState } from "./rskTypeList.state";
import { DownloadModuleTypeSettingsModule } from "../../../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    GridModule,
    CommonModule,
    DownloadModuleTypeSettingsModule,
    UIRouterModule.forChild({
      states: [ rskTypeListState ],
    }),
  ],
  declarations: [ RskTypeListComponent ],
})
class RskTypeListModule { }

export { RskTypeListModule };
