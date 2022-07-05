import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { caHumanFactoryCategoryFormViewState } from './caHumanFactoryCategoryFormView.state';
import { CaHumanFactoryCategoryFormView } from './caHumanFactoryCategoryFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        caHumanFactoryCategoryFormViewState
      ]
    }),
  ],
  declarations: [CaHumanFactoryCategoryFormView]
})
class CaHumanFactoryCategoryFormViewModule { }

export { CaHumanFactoryCategoryFormViewModule };
