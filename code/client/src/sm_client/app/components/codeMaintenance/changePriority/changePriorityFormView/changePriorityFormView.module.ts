import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { changePriorityFormViewState } from './changePriorityFormView.state';
import { ChangePriorityFormView } from './changePriorityFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        changePriorityFormViewState
      ]
    }),
  ],
  declarations: [ChangePriorityFormView]
})
class ChangePriorityFormViewModule { }

export { ChangePriorityFormViewModule };
