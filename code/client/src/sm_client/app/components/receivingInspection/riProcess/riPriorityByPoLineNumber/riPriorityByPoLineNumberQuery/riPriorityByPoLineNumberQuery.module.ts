import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riPriorityByPoLineNumberQueryState } from './riPriorityByPoLineNumberQuery.state';
import { RiPriorityByPoLineNumberQuery } from './riPriorityByPoLineNumberQuery.component';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { PoNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    PoNumberFindFormModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        riPriorityByPoLineNumberQueryState
      ]
    }),
  ],
  declarations: [RiPriorityByPoLineNumberQuery]
})
class RiPriorityByPoLineNumberQueryModule { }

export { RiPriorityByPoLineNumberQueryModule };
