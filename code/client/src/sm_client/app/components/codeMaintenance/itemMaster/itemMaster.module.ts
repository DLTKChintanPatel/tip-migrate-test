import {CommonModule} from "@angular/common";
import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";

import {ItemMaster} from "./itemMaster.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {ItemMasterState} from "./itemMaster.state";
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
import {ItemMasterOpportunityCountModule} from "./itemMasterOpportunityCount/itemMasterOpportunityCount.module";
import {ItemMasterPartNumberModule} from "./itemMasterPartNumber/itemMasterPartNumber.module";
import {ItemMasterQueryModule} from "./itemMasterQuery/itemMasterQuery.module";
import {ItemMasterRelatedSegmentsModule} from "./itemMasterRelatedSegments/itemMasterRelatedSegments.module";
import {TipInfoDrilldownModule} from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipAuditTrailModule } from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipNavigationBarModule } from "../../tipBasicComponents/tip-nav-bar/tip-nav-bar.module";


@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        ItemMasterAlternatePartsModule,ItemMasterControlModule,
        ItemMasterIntegrationModule,
        ItemMasterListModule,
        ItemMasterOpportunityCountModule,
        ItemMasterPartNumberModule,
        ItemMasterQueryModule,
        ItemMasterRelatedSegmentsModule,
        ItemMasterSnControlModule,
        TipAttributeDirectivesModule,
        GridModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        FormsModule,
        TipInfoDrilldownModule,
        TipAuditTrailModule,
        TipNavigationBarModule
        
    ],
    declarations: [ItemMaster],
    
})
class ItemMasterModule {
}

export {ItemMasterModule};
