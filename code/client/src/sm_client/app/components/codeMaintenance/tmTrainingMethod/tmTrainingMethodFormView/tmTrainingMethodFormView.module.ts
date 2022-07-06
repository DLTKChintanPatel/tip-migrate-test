import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tmTrainingMethodFormViewState } from './tmTrainingMethodFormView.state';
import { TmTrainingMethodFormView } from './tmTrainingMethodFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        tmTrainingMethodFormViewState
      ]
    }),
  ],
  declarations: [TmTrainingMethodFormView]
})
class TmTrainingMethodFormViewModule { }

export { TmTrainingMethodFormViewModule };
