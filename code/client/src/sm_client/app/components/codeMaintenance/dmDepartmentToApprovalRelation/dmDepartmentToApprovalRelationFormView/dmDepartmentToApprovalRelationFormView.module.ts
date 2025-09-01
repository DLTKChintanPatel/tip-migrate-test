import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DmDepartmentToApprovalRelationFormView } from './dmDepartmentToApprovalRelationFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
// ReassigneeFindFormModule should be imported from correct path - removing invalid import

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        DxTextBoxModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        // ReassigneeFindFormModule removed - invalid import
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])  // Modal component - no routing needed,
        DmDepartmentToApprovalRelationFormView
    ],
})
class DmDepartmentToApprovalRelationFormViewModule { }

export { DmDepartmentToApprovalRelationFormViewModule };
