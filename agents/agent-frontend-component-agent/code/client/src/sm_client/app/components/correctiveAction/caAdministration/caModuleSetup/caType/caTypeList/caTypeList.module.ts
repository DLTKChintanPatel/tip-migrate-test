import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { CaTypeList } from "./caTypeList.component";
import { caTypeListState } from "./caTypeList.state";
import { DownloadModuleTypeSettingsModule } from "src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.module";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    CommonModule,
    GridModule,
    FormsModule,
		TipTrimSpaceModule,
    DownloadModuleTypeSettingsModule,
    UIRouterModule.forChild({
      states: [
        caTypeListState
      ]
    }),
  ],
  declarations: [CaTypeList]
})
class CaTypeListModule { }

export { CaTypeListModule };
