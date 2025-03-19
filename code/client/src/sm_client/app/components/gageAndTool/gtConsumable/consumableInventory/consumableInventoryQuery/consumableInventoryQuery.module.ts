import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { consumableInventoryQueryState } from './consumableInventoryQuery.state';
import { ConsumableInventoryQuery } from './consumableInventoryQuery.component';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { StockRoomLocFindFormModule } from "../../../../common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.module";
import { ConsumableItemFindFormModule } from "../../../../common/findFormAngular/consumableItemFindForm/consumableItemFindForm.module";
import { TipDateFieldModule } from "../../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    StockRoomLocFindFormModule,
    ConsumableItemFindFormModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        consumableInventoryQueryState
      ]
    }),
  ],
  declarations: [ConsumableInventoryQuery]
})
class ConsumableInventoryQueryModule { }

export { ConsumableInventoryQueryModule };
