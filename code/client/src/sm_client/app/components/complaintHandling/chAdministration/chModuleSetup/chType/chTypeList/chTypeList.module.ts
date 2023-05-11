import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { ChTypeListComponent } from "./chTypeList.component";
import { chTypeListState } from "./chTypeList.state";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DownloadModuleTypeSettingsModule } from "src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipAttributeDirectivesModule,
        DownloadModuleTypeSettingsModule,
        UIRouterModule.forChild({
            states: [
                chTypeListState
            ],
        }),
    ],
    declarations: [ChTypeListComponent]
})

class ChTypeListModule {  }

export { ChTypeListModule };