import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { assetLimitationFormViewState } from './assetLimitationFormView.state';
import { AssetLimitationFormView } from './assetLimitationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        assetLimitationFormViewState
      ]
    }),
  ],
  declarations: [AssetLimitationFormView]
})
class AssetLimitationFormViewModule { }

export { AssetLimitationFormViewModule };
