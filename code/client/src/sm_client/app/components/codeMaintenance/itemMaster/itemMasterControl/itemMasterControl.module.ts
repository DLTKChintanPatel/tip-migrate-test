import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {ItemMasterControlState} from "./itemMasterControl.state";
import {ItemMasterControl} from "./itemMasterControl.component";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {TipAttachmentBarModule} from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {DxHtmlEditorModule} from "devextreme-angular";
import {CommonModule} from "@angular/common";
import {TipInfoDrilldownModule} from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";

@NgModule({
    imports: [
        FormsModule,
        UIRouterModule.forChild({
            states: [
                ItemMasterControlState
            ]
        }),
        TipAttributeDirectivesModule,
        TipAttachmentBarModule,
        GridModule,
        DxHtmlEditorModule,
        CommonModule,
        TipInfoDrilldownModule,
    ],
    declarations: [ItemMasterControl]
})
class ItemMasterControlModule {
}

export {ItemMasterControlModule};