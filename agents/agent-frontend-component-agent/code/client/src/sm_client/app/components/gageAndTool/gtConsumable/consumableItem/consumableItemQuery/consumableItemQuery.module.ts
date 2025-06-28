import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { consumableItemQueryState } from './consumableItemQuery.state';
import { ConsumableItemQuery } from './consumableItemQuery.component';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { AssetCategoryFindFormModule } from "../../../../common/findFormAngular/assetCategoryFindForm/assetCategoryFindForm.module";
import { ManufacturerFindFormModule } from "../../../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    AssetCategoryFindFormModule,
    ManufacturerFindFormModule,
    UIRouterModule.forChild({
      states: [
        consumableItemQueryState
      ]
    }),
  ],
  declarations: [ConsumableItemQuery]
})
class ConsumableItemQueryModule { }

export { ConsumableItemQueryModule };
