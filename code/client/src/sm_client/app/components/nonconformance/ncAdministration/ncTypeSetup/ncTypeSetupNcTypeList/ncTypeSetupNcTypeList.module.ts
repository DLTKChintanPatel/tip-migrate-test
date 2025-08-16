import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ncTypeSetupNcTypeListState } from './ncTypeSetupNcTypeList.state';
import { NcTypeSetupNcTypeList } from './ncTypeSetupNcTypeList.component';
import { GridModule } from '../../../../tipBasicComponents/grid/grid.module';
import { DownloadModuleTypeSettingsModule } from '../../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module';

@NgModule({
  imports: [
    GridModule,
    DownloadModuleTypeSettingsModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupNcTypeListState
      ]
    }),
  ],
  declarations: [NcTypeSetupNcTypeList]
})
class NcTypeSetupNcTypeListModule { }

export { NcTypeSetupNcTypeListModule };
