import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { apqTypeListState } from './apqTypeList.state';
import { ApqTypeList } from './apqTypeList.component';
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { DownloadModuleTypeSettingsModule } from "src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
  imports: [
    GridModule,
    DownloadModuleTypeSettingsModule,
    UIRouterModule.forChild({
      states: [
        apqTypeListState
      ]
    }),
  ],
  declarations: [ApqTypeList]
})
class ApqTypeListModule { }

export { ApqTypeListModule };
