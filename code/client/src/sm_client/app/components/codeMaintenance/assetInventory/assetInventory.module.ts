import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { AssetInventoryQueryModule } from './assetInventoryQuery/assetInventoryQuery.module';
import { AssetInventoryListModule } from './assetInventoryList/assetInventoryList.module';
import { AssetNumberFindFormModule } from '../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { AssetInventory }  from './assetInventory.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),

        AssetInventoryQueryModule,AssetInventoryListModule,
      AssetNumberFindFormModule
    ],
    declarations: [ AssetInventory ],})
  class AssetInventoryModule { }
  
  export { AssetInventoryModule };