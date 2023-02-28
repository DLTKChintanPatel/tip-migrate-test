import {CommonModule} from "@angular/common";
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";

import {ItemMaster} from "./itemMaster.component";
import {ItemMasterState} from "./itemMaster.state";
import {ItemMasterIntegrationModule} from "./itemMasterIntegration/itemMasterIntegration.module";
import {ItemMasterAlternatePartsModule} from "./itemMasterAlternateParts/itemMasterAlternateParts.module";
import {ItemMasterListModule} from "./itemMasterList/itemMasterList.module";
import {ItemMasterControlModule} from "./itemMasterControl/itemMasterControl.module";
import {ItemMasterSnControlModule} from "./itemMasterSnControl/itemMasterSnControl.module";
import {TipAttributeDirectivesModule} from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";
import {TipAttachmentBarModule} from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {DxHtmlEditorModule} from "devextreme-angular";
import {FormsModule} from "@angular/forms";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                ItemMasterState
            ]
        }),
        ItemMasterIntegrationModule,
        ItemMasterAlternatePartsModule,
        ItemMasterListModule,
        ItemMasterControlModule,
        ItemMasterSnControlModule,
        TipAttributeDirectivesModule,
        GridModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        FormsModule,
    ],
    declarations: [ItemMaster],
    entryComponents: [],
})
class ItemMasterModule {
}

export {ItemMasterModule};
