import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riPriorityByProjectFormViewState } from './riPriorityByProjectFormView.state';
import { RiPriorityByProjectFormView } from './riPriorityByProjectFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { ProjectFindFormModule } from '../../../common/findFormAngular/projectFindForm/projectFindForm.module';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    ProjectFindFormModule,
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
