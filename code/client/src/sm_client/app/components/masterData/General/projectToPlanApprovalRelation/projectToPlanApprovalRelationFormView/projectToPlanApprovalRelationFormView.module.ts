import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ProjectToPlanApprovalRelationFormView } from './projectToPlanApprovalRelationFormView.component';
import {GenericCodeMaintenanceFormViewModule} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { DxTextBoxModule } from 'devextreme-angular';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        FormsModule,
        GenericCodeMaintenanceFormViewModule,
        DxTextBoxModule,
        GridModule,
        LoginIdFindFormModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])  // Modal component - no routing needed,
        ProjectToPlanApprovalRelationFormView
    ],
})
class ProjectToPlanApprovalRelationFormViewModule { }

export { ProjectToPlanApprovalRelationFormViewModule };
