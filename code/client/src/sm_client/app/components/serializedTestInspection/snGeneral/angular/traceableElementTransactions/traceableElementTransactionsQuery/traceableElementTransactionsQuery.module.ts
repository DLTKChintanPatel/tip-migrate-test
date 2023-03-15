import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { traceableElementTransactionsQueryState } from './traceableElementTransactionsQuery.state';
import { TraceableElementTransactionsQuery } from './traceableElementTransactionsQuery.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        traceableElementTransactionsQueryState
      ]
    }),
  ],
  declarations: [TraceableElementTransactionsQuery]
})
class TraceableElementTransactionsQueryModule { }

export { TraceableElementTransactionsQueryModule };
