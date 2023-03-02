import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { charManagementFormViewState } from './charManagementFormView.state';
import { CharManagementFormView } from './charManagementFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { CommonModule } from '@angular/common';
import { GridModule } from '../../tipBasicComponents/grid/grid.module';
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


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    GridModule,
    TipAttributeDirectivesModule,
    TipZoomMemoFormModule,
    GenericCodeMaintenanceFormViewModule,
    CustomerFindFormModule,
    SupplierFindFormModule,
    PartNumberFindFormModule,
    PoNumberFindFormModule,
    ProcessFindFormModule,
    ManufacturerFindFormModule,
    OperationFindFormModule,
    TipAdminUiDrawerModule,
    RiSpecificCriteriaFormViewModule,
    SpecificCriteriaFormViewModule,
    UIRouterModule.forChild({
      states: [
        charManagementFormViewState
      ]
    }),
  ],
  declarations: [CharManagementFormView]
})
class CharManagementFormViewModule { }

export { CharManagementFormViewModule };
