import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { manufacturerSiteFormViewState } from './manufacturerSiteFormView.state';
import { ManufacturerSiteFormView } from './manufacturerSiteFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        manufacturerSiteFormViewState
      ]
    }),
  ],
  declarations: [ManufacturerSiteFormView]
})
class ManufacturerSiteFormViewModule { }

export { ManufacturerSiteFormViewModule };
