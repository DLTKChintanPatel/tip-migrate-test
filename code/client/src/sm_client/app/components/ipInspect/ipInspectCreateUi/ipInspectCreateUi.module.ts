import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import {IpInspectCreateUi} from "./ipInspectCreateUi.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {IpInspectCreateUiState} from [state file];
import {DataSegmentFindFormModule} from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import {TipZoomMemoFormModule} from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import {TipAdminUiDrawerModule} from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import {TipUiSortableModule} from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import {TipValidationTypeInfoModule} from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DataSegmentFindFormModule, TipZoomMemoFormModule,
        TipAdminUiDrawerModule,
        TipUiSortableModule,
        TipValidationTypeInfoModule,
        TipQaUiModule,
        IpInspectCreateUi
    ],
})
class IpInspectCreateUiModule { }

export { IpInspectCreateUiModule };
