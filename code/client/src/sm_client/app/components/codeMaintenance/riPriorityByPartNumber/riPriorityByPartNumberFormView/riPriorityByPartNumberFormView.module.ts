import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riPriorityByPartNumberFormViewState } from './riPriorityByPartNumberFormView.state';
import { RiPriorityByPartNumberFormView } from './riPriorityByPartNumberFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { PartNumberFindFormModule } from '../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { CommonModule } from '@angular/common';
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    PartNumberFindFormModule,
    CommonModule,
    GenericCodeMaintenanceFormViewModule,
    TipDateFieldModule,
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
