import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CharManagementFormView } from './charManagementFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipZoomMemoFormModule } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module';
import { CustomerFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module';
import { SupplierFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module';
import { PartNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { PoNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.module';
import { ManufacturerFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module';
import { OperationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module';
import { ProcessFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.module';
import { TipAdminUiDrawerModule } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module';
import { SpecificCriteriaFormViewModule } from 'src/sm_client/app/components/codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.module';
import { RiSpecificCriteriaFormViewModule } from '../../riAdministration/riSpecificCriteria/riSpecificCriteriaFormView/riSpecificCriteriaFormView.module';
import { DxCheckBoxModule, DxLoadIndicatorModule } from 'devextreme-angular';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        GridModule,
        TipAttributeDirectivesModule,
        TipZoomMemoFormModule,
        TipAdminUiDrawerModule,
        DxCheckBoxModule,
        RiSpecificCriteriaFormViewModule,
        SpecificCriteriaFormViewModule,
        DxLoadIndicatorModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])  // Modal component - no routing needed,
        CharManagementFormView
    ],
})
class CharManagementFormViewModule { }

export { CharManagementFormViewModule };
