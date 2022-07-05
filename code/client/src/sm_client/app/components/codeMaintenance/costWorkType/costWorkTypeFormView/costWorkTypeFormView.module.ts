import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { costWorkTypeFormViewState } from './costWorkTypeFormView.state';
import { CostWorkTypeFormView } from './costWorkTypeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        costWorkTypeFormViewState
      ]
    }),
  ],
  declarations: [CostWorkTypeFormView]
})
class CostWorkTypeFormViewModule { }

export { CostWorkTypeFormViewModule };
