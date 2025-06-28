import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common';
import { UIRouterModule } from "@uirouter/angular";
import { assetFamilyFormViewState } from './assetFamilyFormView.state';
import { AssetFamilyFormView } from './assetFamilyFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        assetFamilyFormViewState
      ]
    }),
  ],
  declarations: [AssetFamilyFormView]
})
class AssetFamilyFormViewModule { }

export { AssetFamilyFormViewModule };
