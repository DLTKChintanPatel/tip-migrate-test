import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TipAttributeDirectivesModule } from '../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from './../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { PartGroupToCommonCriteria } from './partGroupToCommonCriteria.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { partGroupToCommonCritState } from ...;
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular';
import { CommonCriteriaFindFormModule } from './../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
import { GridModule } from './../../tipBasicComponents/grid/grid.module';
import { WarehouseFindFormModule } from '../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module';
import { OperationFindFormModule } from '../../common/findFormAngular/operationFindForm/operationFindForm.module';

@NgModule({
    imports: [
      GridModule,
      DxTextBoxModule,
      CommonModule,
      CommonCriteriaFindFormModule,
      WarehouseFindFormModule,
      OperationFindFormModule,
      FormsModule,
      TipAttributeDirectivesModule,
      GenericCodeMaintenanceFormViewModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [PartGroupToCommonCriteria]
  })

 class PartGroupToCommonCritModule { }

export { PartGroupToCommonCritModule };