import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { traceableElementTransactionsFormViewState } from './traceableElementTransactionsFormView.state';
import { TraceableElementTransactionsFormView } from './traceableElementTransactionsFormView.component';
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        traceableElementTransactionsFormViewState
      ]
    }),
  ],
  declarations: [TraceableElementTransactionsFormView]
})
class TraceableElementTransactionsFormViewModule { }

export { TraceableElementTransactionsFormViewModule };
