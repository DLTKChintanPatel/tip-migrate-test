import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { potentialAreasOfImpactFormViewState } from './potentialAreasOfImpactFormView.state';
import { PotentialAreasOfImpactFormView } from './potentialAreasOfImpactFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        potentialAreasOfImpactFormViewState
      ]
    }),
  ],
  declarations: [PotentialAreasOfImpactFormView]
})
class PotentialAreasOfImpactFormViewModule { }

export { PotentialAreasOfImpactFormViewModule };
