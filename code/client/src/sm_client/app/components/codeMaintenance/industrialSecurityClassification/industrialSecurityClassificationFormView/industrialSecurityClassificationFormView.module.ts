import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { industrialSecurityClassificationFormViewState } from './industrialSecurityClassificationFormView.state';
import { IndustrialSecurityClassificationFormView } from './industrialSecurityClassificationFormView.component';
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
        industrialSecurityClassificationFormViewState
      ]
    }),
  ],
  declarations: [IndustrialSecurityClassificationFormView]
})
class IndustrialSecurityClassificationFormViewModule { }

export { IndustrialSecurityClassificationFormViewModule };
