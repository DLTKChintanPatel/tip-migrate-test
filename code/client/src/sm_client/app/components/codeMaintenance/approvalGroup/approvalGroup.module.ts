import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ApprovalGroupFormViewModule } from "./approvalGroupFromView/approvalGroupFormView.module";
import { ApprovalGroupListModule } from "./approvalGroupList/approvalGroupList.module";
import { ApprovalGroupQueryModule } from "./approvalGroupQuery/approvalGroupQuery.module";
import { ApprovalGroupSupplierAccessModule } from './approvalGroupSupplierAccess/approvalGroupSupplierAccess.module';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        ApprovalGroupFormViewModule,
        ApprovalGroupListModule,
        ApprovalGroupQueryModule,
        ApprovalGroupSupplierAccessModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./approvalGroup.component').then(m => m.ApprovalGroupFormViewModule),
    children: []
  }
]),
        ApprovalGroupComponent
    ],
})
class ApprovalGroupModule {};

export { ApprovalGroupModule };