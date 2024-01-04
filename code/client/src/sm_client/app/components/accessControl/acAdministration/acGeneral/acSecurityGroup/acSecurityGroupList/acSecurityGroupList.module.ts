// LINT_TAG 55F7811CAFBF087435A170D8AAC955D05C1CB2A2689176979BE79D98922018A7
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { FindFormModule } from "../../../../../common/findFormAngular/genericFindForm/findForm.module";
import { AcSecurityGroupListComponent } from "./acSecurityGroupList.component";
import { acSecurityGroupListState } from "./acSecurityGroupList.state";
import { DownloadModuleTypeSettingsModule } from "src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
      FindFormModule,
      DownloadModuleTypeSettingsModule,
      UIRouterModule.forChild({
        states: [
            acSecurityGroupListState
        ]
      }),
    ],
    declarations: [AcSecurityGroupListComponent]
  })

class AcSecurityGroupListModule { }

export { AcSecurityGroupListModule };