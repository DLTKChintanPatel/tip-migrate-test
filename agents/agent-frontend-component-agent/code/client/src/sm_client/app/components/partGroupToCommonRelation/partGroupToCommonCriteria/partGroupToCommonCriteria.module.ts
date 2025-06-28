import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from '../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from './../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { PartGroupToCommonCriteria } from './partGroupToCommonCriteria.component';
import { partGroupToCommonCritState } from './partGroupToCommonCriteria.state';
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
      UIRouterModule.forChild({
        states: [
            partGroupToCommonCritState
        ]
      }),
    ],
    declarations: [PartGroupToCommonCriteria]
  })

 class PartGroupToCommonCritModule { }

export { PartGroupToCommonCritModule };