import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { RiPriorityByProjectFormView } from './riPriorityByProjectFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { ProjectFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module';
import { CommonModule } from '@angular/common';
// import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        ProjectFindFormModule,
        // TipDateFieldModule, - commented out due to wrong import path
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),  // Modal component - no routing needed
        RiPriorityByProjectFormView
    ]
})
export class RiPriorityByProjectFormViewModule {}
