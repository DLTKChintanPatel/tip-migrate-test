import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { traceElementStatusFormViewState } from './traceElementStatusFormView.state';
import { TraceElementStatusFormView } from './traceElementStatusFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        traceElementStatusFormViewState
      ]
    }),
  ],
  declarations: [TraceElementStatusFormView]
})
class TraceElementStatusFormViewModule { }

export { TraceElementStatusFormViewModule };
