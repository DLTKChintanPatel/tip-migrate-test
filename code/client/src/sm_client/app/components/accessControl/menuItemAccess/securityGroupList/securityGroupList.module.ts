import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";

import { SecurityGroupList }  from './securityGroupList.component';
import { securityGroupListState } from './securityGroupList.state';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DownloadModuleTypeSettingsModule } from "../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    DownloadModuleTypeSettingsModule,
    UIRouterModule.forChild({
      states: [
        securityGroupListState
      ]
    }),
  ],
  declarations: [ SecurityGroupList ],
  entryComponents: []
})
class SecurityGroupListModule { }

export { SecurityGroupListModule };
