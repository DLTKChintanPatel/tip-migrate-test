import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common';
import { UIRouterModule } from "@uirouter/angular";
import { stockRoomLocationFormViewState } from './stockRoomLocationFormView.state';
import { StockRoomLocationFormView } from './stockRoomLocationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    LoginIdFindFormModule,
    UIRouterModule.forChild({
      states: [
        stockRoomLocationFormViewState
      ]
    }),
  ],
  declarations: [StockRoomLocationFormView]
})
class StockRoomLocationFormViewModule { }

export { StockRoomLocationFormViewModule };
