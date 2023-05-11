import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ipTypeParamsListState } from './ipTypeParamsList.state';
import { IpTypeParamsList } from './iptypeParamsList.component';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DownloadModuleTypeSettingsModule } from "../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
  imports: [
    GridModule,
    DownloadModuleTypeSettingsModule,
    UIRouterModule.forChild({
      states: [
        ipTypeParamsListState
      ]
    }),
  ],
  declarations: [IpTypeParamsList]
})
class IpTypeParamsListModule { }

export { IpTypeParamsListModule };
