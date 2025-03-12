import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { assetInventoryQueryState } from './assetInventoryQuery.state';
import { AssetInventoryQuery } from './assetInventoryQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { LoginIdFindFormModule } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { AssetNumberFindFormModule } from '../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { StockRoomLocFindFormModule } from '../../../common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.module';
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    LoginIdFindFormModule,
    AssetNumberFindFormModule,
    SupplierFindFormModule,
    StockRoomLocFindFormModule,
    TipAttributeDirectivesModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        assetInventoryQueryState
      ]
    }),
  ],
  declarations: [AssetInventoryQuery]
})
class AssetInventoryQueryModule { }

export { AssetInventoryQueryModule };