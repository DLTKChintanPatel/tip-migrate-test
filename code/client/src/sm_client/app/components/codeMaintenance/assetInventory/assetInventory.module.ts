import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { AssetInventoryQueryModule } from './assetInventoryQuery/assetInventoryQuery.module';
import { AssetInventoryListModule } from './assetInventoryList/assetInventoryList.module';
import { AssetNumberFindFormModule } from '../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { AssetInventory }  from './assetInventory.component';
import { assetInventoryState } from './assetInventory.state';


@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      UIRouterModule.forChild({
        states: [
          assetInventoryState
        ]
      }),
      AssetInventoryQueryModule,
      AssetInventoryListModule,
      AssetNumberFindFormModule
    ],
    declarations: [ AssetInventory ],
    
  })
  class AssetInventoryModule { }
  
  export { AssetInventoryModule };