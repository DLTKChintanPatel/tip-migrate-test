import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { viewDpmResultsFormViewState } from './viewDpmResultsFormView.state';
import { ViewDpmResultsFormView } from './viewDpmResultsFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        viewDpmResultsFormViewState
      ]
    }),
  ],
  declarations: [ViewDpmResultsFormView]
})
class ViewDpmResultsFormViewModule { }

export { ViewDpmResultsFormViewModule };
