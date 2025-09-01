// // LINT_TAG C334048C180061A48A2B755B31A0F5E6EE33030F3423A2B72239F5C6E9ED0710
// LINT_TAG 16F46420EC78D756FFC424B1E93C5185CABCFA676EA3EAA8B241054D8E675B2C
'use strict';
import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router"; 
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { RouteCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { AssetNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { AssetFamilyFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { NotificationTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipOperationUpdateFormModule } from "src/sm_client/app/components/common/tipOperationUpdateForm/tipOperationUpdateForm.module";
import { DxDataGridModule, DxCheckBoxModule, DxTextBoxModule } from 'devextreme-angular';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GridModule,
        DxDataGridModule,
        DxCheckBoxModule,
        DxTextBoxModule,
        RouteCodeFindFormModule,
        AssetNumberFindFormModule,
        AssetFamilyFindFormModule,
        ReassigneeFindFormModule,
        NotificationTemplateFindFormModule,
        TipAttachmentBarModule,
        TipOperationUpdateFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./operationCodeDetails.component').then(m => m., )
  }
]),
        OperationCodeDetailsComponent
    ],
})

class OperationCodeDetailsModule { }

export { OperationCodeDetailsModule };