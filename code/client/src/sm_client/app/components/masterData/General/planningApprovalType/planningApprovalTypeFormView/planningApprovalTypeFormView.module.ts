import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { PlanningApprovalTypeFormViewComponent } from './planningApprovalTypeFormView.component';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FormsModule } from "@angular/forms";
import { DevExtremeModule, DxCheckBoxModule, DxTemplateModule } from "devextreme-angular";
import { CommonModule } from "@angular/common";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { NotificationTemplateFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        DevExtremeModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        ReassigneeFindFormModule,
        NotificationTemplateFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])  // Modal component - no routing needed,
        PlanningApprovalTypeFormViewComponent
    ],
})
class PlanningApprovalTypeFormViewModule { }

export { PlanningApprovalTypeFormViewModule };
