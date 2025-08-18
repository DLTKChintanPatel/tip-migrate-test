import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";

import { SecurityGroupList }  from './securityGroupList.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { securityGroupListState } from ...;
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DownloadModuleTypeSettingsModule } from "../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    DownloadModuleTypeSettingsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ SecurityGroupList ],
  
})
class SecurityGroupListModule { }

export { SecurityGroupListModule };
