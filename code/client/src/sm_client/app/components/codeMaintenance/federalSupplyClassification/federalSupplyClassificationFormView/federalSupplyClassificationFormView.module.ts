import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { federalSupplyClassificationFormViewState } from './federalSupplyClassificationFormView.state';
import { FederalSupplyClassificationFormView } from './federalSupplyClassificationFormView.component';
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
        federalSupplyClassificationFormViewState
      ]
    }),
  ],
  declarations: [FederalSupplyClassificationFormView]
})
class FederalSupplyClassificationFormViewModule { }

export { FederalSupplyClassificationFormViewModule };
