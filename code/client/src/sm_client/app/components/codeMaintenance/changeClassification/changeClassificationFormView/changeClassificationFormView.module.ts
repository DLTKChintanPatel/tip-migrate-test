import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { changeClassificationFormViewState } from './changeClassificationFormView.state';
import { ChangeClassificationFormView } from './changeClassificationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        changeClassificationFormViewState
      ]
    }),
  ],
  declarations: [ChangeClassificationFormView]
})
class ChangeClassificationFormViewModule { }

export { ChangeClassificationFormViewModule };
