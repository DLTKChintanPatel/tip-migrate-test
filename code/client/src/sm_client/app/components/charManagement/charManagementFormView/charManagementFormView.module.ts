import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { charManagementFormViewState } from ...;
import { CharManagementFormView } from './charManagementFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";import { GridModule } from '../../tipBasicComponents/grid/grid.module';
import { TipZoomMemoFormModule } from '../../common/tipZoomMemoForm/tipZoomMemoForm.module';
import { CustomerFindFormModule } from '../../common/findFormAngular/customerFindForm/customerFindForm.module';
import { SupplierFindFormModule } from '../../common/findFormAngular/supplierFindForm/supplierFindForm.module';
import { PartNumberFindFormModule } from '../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { PoNumberFindFormModule } from '../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module';
import { ManufacturerFindFormModule } from '../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module';
import { OperationFindFormModule } from '../../common/findFormAngular/operationFindForm/operationFindForm.module';
import { ProcessFindFormModule } from '../../common/findFormAngular/processFindForm/processFindForm.module';
import { TipAdminUiDrawerModule } from '../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module';
import { SpecificCriteriaFormViewModule } from '../../codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.module';
import { RiSpecificCriteriaFormViewModule } from '../../riAdministration/riSpecificCriteria/riSpecificCriteriaFormView/riSpecificCriteriaFormView.module';
import { DxCheckBoxModule, DxLoadIndicatorModule } from 'devextreme-angular';
import { TipDateFieldModule } from "../../tipBasicComponents/tip-date-field/tip-date-field.module";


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
        RouterModule.forChild([])
    ],
  declarations: [CharManagementFormView]
})
class CharManagementFormViewModule { }

export { CharManagementFormViewModule };
