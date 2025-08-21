import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CustomerFindFormModule } from "../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipTwoPaneFormModule } from "../../common/tipTwoPaneForm/tipTwoPaneForm.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { ChIdentificationComponent } from "./chIdentification.component";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAdminUiDrawerModule,
        TipQaUiModule,
        TipUiSortableModule,
        TipInfoDrilldownModule,
        CustomerFindFormModule,
        DataSegmentFindFormModule,
        TipZoomMemoFormModule,
        TipTwoPaneFormModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [
        ChIdentificationComponent
    ],
    exports: [
        ChIdentificationComponent
    ],})
export class ChIdentificationModule{}