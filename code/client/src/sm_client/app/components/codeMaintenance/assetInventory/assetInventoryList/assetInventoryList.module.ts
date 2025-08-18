import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { assetInventoryListState } from ...;
import { AssetInventoryList } from './assetInventoryList.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    GridModule,
    TipAttributeDirectivesModule,
    TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [AssetInventoryList]
})
class AssetInventoryListModule { }

export { AssetInventoryListModule };