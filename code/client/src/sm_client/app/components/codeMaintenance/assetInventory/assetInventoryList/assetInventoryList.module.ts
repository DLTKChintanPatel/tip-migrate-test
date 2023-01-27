import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { assetInventoryListState } from './assetInventoryList.state';
import { AssetInventoryList } from './assetInventoryList.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        assetInventoryListState
      ]
    }),
  ],
  declarations: [AssetInventoryList]
})
class AssetInventoryListModule { }

export { AssetInventoryListModule };