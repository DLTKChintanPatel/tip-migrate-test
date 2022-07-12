import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { sfeWorkOrderPriority1FormViewState } from './sfeWorkOrderPriority1FormView.state';
import { SfeWorkOrderPriority1FormView } from './sfeWorkOrderPriority1FormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        sfeWorkOrderPriority1FormViewState
      ]
    }),
  ],
  declarations: [SfeWorkOrderPriority1FormView]
})
class SfeWorkOrderPriority1FormViewModule { }

export { SfeWorkOrderPriority1FormViewModule };
