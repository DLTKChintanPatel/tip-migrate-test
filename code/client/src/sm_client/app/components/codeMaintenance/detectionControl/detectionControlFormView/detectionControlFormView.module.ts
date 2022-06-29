import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { detectionControlFormViewState } from './detectionControlFormView.state';
import { DetectionControlFormView } from './detectionControlFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        detectionControlFormViewState
      ]
    }),
  ],
  declarations: [DetectionControlFormView]
})
class DetectionControlFormViewModule { }

export { DetectionControlFormViewModule };
