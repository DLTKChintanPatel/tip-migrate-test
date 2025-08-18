import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { GenericCodeMaintenanceQueryModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { commodityToCommonQueryState } from ...;
import { CommodityToCommonQuery } from "./commodityToCommonRelationQuery.component";
import { CommodityFindFormModule } from "../../common/findFormAngular/commodityFindForm/commodityFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    CommodityFindFormModule,
    GenericCodeMaintenanceQueryButtonRowModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [CommodityToCommonQuery]
})
class CommodityToCommonQueryModule { }

export { CommodityToCommonQueryModule };
