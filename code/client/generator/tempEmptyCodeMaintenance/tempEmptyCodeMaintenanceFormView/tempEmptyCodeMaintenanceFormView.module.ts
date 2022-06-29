import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tempEmptyCodeMaintenanceFormViewState } from './tempEmptyCodeMaintenanceFormView.state';
import { TempEmptyCodeMaintenanceFormView } from './tempEmptyCodeMaintenanceFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        tempEmptyCodeMaintenanceFormViewState
      ]
    }),
  ],
  declarations: [TempEmptyCodeMaintenanceFormView]
})
class TempEmptyCodeMaintenanceFormViewModule { }

export { TempEmptyCodeMaintenanceFormViewModule };
