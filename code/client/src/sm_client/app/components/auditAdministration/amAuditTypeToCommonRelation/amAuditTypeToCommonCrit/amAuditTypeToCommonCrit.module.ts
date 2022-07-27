import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { amAuditTypeToCommonCritState } from './amAuditTypeToCommonCrit.state';
import { AmAuditTypeToCommonCrit } from './amAuditTypeToCommonCrit.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { CommonModule } from '@angular/common';
import { CommonCriteriaFindFormModule } from '../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
import { DxTextBoxModule } from 'devextreme-angular';

// import { DxoDataSourceModule } from 'devextreme-angular/ui/nested';
@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    GridModule,
    CommonModule,
    CommonCriteriaFindFormModule,
    DxTextBoxModule,
    UIRouterModule.forChild({
      states: [
        amAuditTypeToCommonCritState
      ]
    }),
  ],
  declarations: [AmAuditTypeToCommonCrit]
})
class AmAuditTypeToCommonCritModule { }

export { AmAuditTypeToCommonCritModule };
