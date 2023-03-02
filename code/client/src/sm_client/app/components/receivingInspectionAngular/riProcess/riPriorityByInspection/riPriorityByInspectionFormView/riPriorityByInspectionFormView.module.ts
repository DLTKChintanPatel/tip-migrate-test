import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riPriorityByInspectionFormViewState } from './riPriorityByInspectionFormView.state';
import { RiPriorityByInspectionFormView } from './riPriorityByInspectionFormView.component';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        riPriorityByInspectionFormViewState
      ]
    }),
  ],
  declarations: [RiPriorityByInspectionFormView]
})
class RiPriorityByInspectionFormViewModule { }

export { RiPriorityByInspectionFormViewModule };
