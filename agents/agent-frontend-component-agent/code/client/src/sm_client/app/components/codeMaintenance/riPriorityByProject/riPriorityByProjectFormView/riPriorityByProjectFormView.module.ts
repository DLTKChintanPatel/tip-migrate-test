import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riPriorityByProjectFormViewState } from './riPriorityByProjectFormView.state';
import { RiPriorityByProjectFormView } from './riPriorityByProjectFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { ProjectFindFormModule } from '../../../common/findFormAngular/projectFindForm/projectFindForm.module';
import { CommonModule } from '@angular/common';
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    ProjectFindFormModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        riPriorityByProjectFormViewState
      ]
    }),
  ],
  declarations: [RiPriorityByProjectFormView]
})
class RiPriorityByProjectFormViewModule { }

export { RiPriorityByProjectFormViewModule };
