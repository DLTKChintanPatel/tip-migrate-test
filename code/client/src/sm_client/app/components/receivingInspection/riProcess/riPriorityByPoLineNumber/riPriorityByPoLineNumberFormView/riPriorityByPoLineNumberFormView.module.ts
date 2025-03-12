import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riPriorityByPoLineNumberFormViewState } from './riPriorityByPoLineNumberFormView.state';
import { RiPriorityByPoLineNumberFormView } from './riPriorityByPoLineNumberFormView.component';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { PoNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { CommonModule } from '@angular/common';
import { TipDateFieldModule } from "../../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    TipAttributeDirectivesModule,
    PoNumberFindFormModule,
    GenericCodeMaintenanceFormViewModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        riPriorityByPoLineNumberFormViewState
      ]
    }),
  ],
  declarations: [RiPriorityByPoLineNumberFormView]
})
class RiPriorityByPoLineNumberFormViewModule { }

export { RiPriorityByPoLineNumberFormViewModule };
