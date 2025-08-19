import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { CaTypeList } from "./caTypeList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { caTypeListState } from ...;
import { DownloadModuleTypeSettingsModule } from "src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.module";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    CommonModule,
    GridModule,
    FormsModule,
		TipTrimSpaceModule,
    DownloadModuleTypeSettingsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [CaTypeList]
})
class CaTypeListModule { }

export { CaTypeListModule };
