import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { stockRoomLocationQueryState } from './stockRoomLocationQuery.state';
import { StockRoomLocationQuery } from './stockRoomLocationQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    LoginIdFindFormModule,
    UIRouterModule.forChild({
      states: [
        stockRoomLocationQueryState
      ]
    }),
  ],
  declarations: [StockRoomLocationQuery]
})
class StockRoomLocationQueryModule { }

export { StockRoomLocationQueryModule };
