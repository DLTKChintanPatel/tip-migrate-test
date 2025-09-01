// // LINT_TAG A3D31BF012936E79B9A1654DC17687287D4AEC322A4B938D8F8841FF5FD4A0E7
'use strict';
import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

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
import { GenericApprovalModule } from 'src/sm_client/app/components/common/genericApproval/genericApproval.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GridModule,
        GenericApprovalModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./operationCodeApprovals.component').then(m => m., )
  }
]),
        OperationCodeApprovalsComponent
    ],
})

class OperationCodeApprovalsModule { }

export { OperationCodeApprovalsModule };
