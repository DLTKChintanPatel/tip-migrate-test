import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { federalSupplyCodeFormViewState } from './federalSupplyCodeFormView.state';
import { FederalSupplyCodeFormView } from './federalSupplyCodeFormView.component';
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
        federalSupplyCodeFormViewState
      ]
    }),
  ],
  declarations: [FederalSupplyCodeFormView]
})
class FederalSupplyCodeFormViewModule { }

export { FederalSupplyCodeFormViewModule };
