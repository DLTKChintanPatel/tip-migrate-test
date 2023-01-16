import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { GenericCodeMaintenanceQueryModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { commodityToCommonQueryState } from "./commodityToCommonRelationQuery.state";
import { CommodityToCommonQuery } from "./commodityToCommonRelationQuery.component";
import { CommodityCodeFormViewModule } from "../../codeMaintenance/commodityCode/commodityCodeFormView/commodityCodeFormView.module";
import { CommonCriteriaFindFormModule } from "../../common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    CommonCriteriaFindFormModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    UIRouterModule.forChild({
      states: [
        commodityToCommonQueryState
      ]
    }),
  ],
  declarations: [CommodityToCommonQuery]
})
class CommodityToCommonQueryModule { }

export { CommodityToCommonQueryModule };
