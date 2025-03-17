import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { riSkipLotGeneralQueryState } from './riSkipLotGeneralQuery.state';
import { RiSkipLotGeneralQuery } from './riSkipLotGeneralQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { PartGroupFindFormModule } from "../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    PartGroupFindFormModule,
    UIRouterModule.forChild({
      states: [
        riSkipLotGeneralQueryState
      ]
    }),
  ],
  declarations: [RiSkipLotGeneralQuery]
})
class RiSkipLotGeneralQueryModule { }

export { RiSkipLotGeneralQueryModule };
