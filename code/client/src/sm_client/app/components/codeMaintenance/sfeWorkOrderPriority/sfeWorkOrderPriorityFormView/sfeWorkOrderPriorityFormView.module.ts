import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { sfeWorkOrderPriorityFormViewState } from './sfeWorkOrderPriorityFormView.state';
import { SfeWorkOrderPriorityFormView } from './sfeWorkOrderPriorityFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        sfeWorkOrderPriorityFormViewState
      ]
    }),
  ],
  declarations: [SfeWorkOrderPriorityFormView]
})
class SfeWorkOrderPriorityFormViewModule { }

export { SfeWorkOrderPriorityFormViewModule };
