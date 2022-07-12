import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { sfeWorkOrderPriority1QueryState } from './sfeWorkOrderPriority1Query.state';
import { SfeWorkOrderPriority1Query } from './sfeWorkOrderPriority1Query.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        sfeWorkOrderPriority1QueryState
      ]
    }),
  ],
  declarations: [SfeWorkOrderPriority1Query]
})
class SfeWorkOrderPriority1QueryModule { }

export { SfeWorkOrderPriority1QueryModule };
