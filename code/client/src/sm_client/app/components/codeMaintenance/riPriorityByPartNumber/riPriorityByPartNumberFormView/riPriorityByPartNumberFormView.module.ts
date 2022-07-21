import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riPriorityByPartNumberFormViewState } from './riPriorityByPartNumberFormView.state';
import { RiPriorityByPartNumberFormView } from './riPriorityByPartNumberFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { PartNumberFindFormModule } from '../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    PartNumberFindFormModule,
    CommonModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        riPriorityByPartNumberFormViewState
      ]
    }),
  ],
  declarations: [RiPriorityByPartNumberFormView]
})
class RiPriorityByPartNumberFormViewModule { }

export { RiPriorityByPartNumberFormViewModule };
