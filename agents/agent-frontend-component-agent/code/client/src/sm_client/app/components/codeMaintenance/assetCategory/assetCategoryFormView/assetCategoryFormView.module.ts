import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { assetCategoryFormViewState } from './assetCategoryFormView.state';
import { AssetCategoryFormView } from './assetCategoryFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    DxCheckBoxModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        assetCategoryFormViewState
      ]
    }),
  ],
  declarations: [AssetCategoryFormView]
})
class AssetCategoryFormViewModule { }

export { AssetCategoryFormViewModule };
