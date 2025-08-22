import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {ItemMasterControlState} from [state file];
import {ItemMasterControl} from "./itemMasterControl.component";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import {TipAttachmentBarModule} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import {DxHtmlEditorModule} from "devextreme-angular";
import {CommonModule} from "@angular/common";
import {TipInfoDrilldownModule} from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module';

@NgModule({
    imports: [
        FormsModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        TipAttributeDirectivesModule, TipAttachmentBarModule,
        GridModule,
        DxHtmlEditorModule,
        CommonModule,
        TipInfoDrilldownModule,
        ItemMasterControl
    ],
})
class ItemMasterControlModule {
}

export {ItemMasterControlModule};