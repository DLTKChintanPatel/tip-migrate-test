import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riClauseToCommonCritState } from './riClauseToCommonCrit.state';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular';
import { CommonCriteriaFindFormModule } from '../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { RiClauseToCommonCriteria } from './riClauseToCommonCrit.component';
import { WarehouseFindFormModule } from '../../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module';


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    GridModule,
    DxTextBoxModule,
    CommonCriteriaFindFormModule,
    WarehouseFindFormModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        riClauseToCommonCritState
      ]
    }),
  ],
  declarations: [RiClauseToCommonCriteria]
})
class RiClauseToCommonCritModule { }

export { RiClauseToCommonCritModule };
