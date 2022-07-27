import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { PartGroupToCommonCritFormView } from './amPartGroupToCommonCrit.component';
import { partGroupToCommonCritFormViewState } from './amPartGroupToCommonCrit.state';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular';
import { CommonCriteriaFindFormModule } from '../../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';


@NgModule({
  imports: [
    GridModule,
    DxTextBoxModule,
    CommonModule,
    CommonCriteriaFindFormModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        partGroupToCommonCritFormViewState
      ]
    }),
  ],
  declarations: [PartGroupToCommonCritFormView]
})
class PartGroupToCommonCritFormViewModule { }

export { PartGroupToCommonCritFormViewModule };
