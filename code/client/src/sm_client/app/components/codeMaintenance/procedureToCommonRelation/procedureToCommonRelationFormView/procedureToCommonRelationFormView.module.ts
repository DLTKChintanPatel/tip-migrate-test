import { FormsModule } from '@angular/forms';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ProcedureToCommonRelationFormView } from './procedureToCommonRelationFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { CommonModule } from '@angular/common';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DxTextBoxModule } from 'devextreme-angular';
import { CommonCriteriaFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        DxTextBoxModule,
        TipAttributeDirectivesModule,
        GenericCodeMaintenanceFormViewModule,
        CommonCriteriaFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),  // Modal component - no routing needed
        ProcedureToCommonRelationFormView
    ],
})
class ProcedureToCommonRelationFormViewModule { }

export { ProcedureToCommonRelationFormViewModule };
