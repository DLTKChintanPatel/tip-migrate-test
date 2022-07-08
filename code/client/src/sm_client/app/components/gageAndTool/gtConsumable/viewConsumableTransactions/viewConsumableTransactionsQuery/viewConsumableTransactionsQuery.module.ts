import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { viewConsumableTransactionsQueryState } from './viewConsumableTransactionsQuery.state';
import { ViewConsumableTransactionsQuery } from './viewConsumableTransactionsQuery.component';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        viewConsumableTransactionsQueryState
      ]
    }),
  ],
  declarations: [ViewConsumableTransactionsQuery]
})
class ViewConsumableTransactionsQueryModule { }

export { ViewConsumableTransactionsQueryModule };
