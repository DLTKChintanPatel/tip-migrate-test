import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { dmDepartmentToApprovalRelationFormViewState } from './dmDepartmentToApprovalRelationFormView.state';
import { DmDepartmentToApprovalRelationFormView } from './dmDepartmentToApprovalRelationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { ReassigneeFindFormModule } from '../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module';

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    GridModule,
    DxTextBoxModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    ReassigneeFindFormModule,
    UIRouterModule.forChild({
      states: [
        dmDepartmentToApprovalRelationFormViewState
      ]
    }),
  ],
  declarations: [DmDepartmentToApprovalRelationFormView]
})
class DmDepartmentToApprovalRelationFormViewModule { }

export { DmDepartmentToApprovalRelationFormViewModule };
