import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { massDocReassignmentFormViewState } from './massDocReassignmentFormView.state';
import { MassDocReassignmentFormView } from './massDocReassignmentFormView.component';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        massDocReassignmentFormViewState
      ]
    }),
  ],
  declarations: [MassDocReassignmentFormView]
})
class MassDocReassignmentFormViewModule { }

export { MassDocReassignmentFormViewModule };
