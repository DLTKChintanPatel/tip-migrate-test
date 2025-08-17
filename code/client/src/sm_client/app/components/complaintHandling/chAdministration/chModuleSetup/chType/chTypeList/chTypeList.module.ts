import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { ChTypeListComponent } from "./chTypeList.component";
import { chTypeListState } from "./chTypeList.state";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DownloadModuleTypeSettingsModule } from "../../../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
		TipTrimSpaceModule,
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