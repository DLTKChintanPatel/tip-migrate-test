import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common';
import { UIRouterModule } from "@uirouter/angular";
import { assetFamilyFormViewState } from './assetFamilyFormView.state';
import { AssetFamilyFormView } from './assetFamilyFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { DxCheckBoxModule } from 'devextreme-angular';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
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
