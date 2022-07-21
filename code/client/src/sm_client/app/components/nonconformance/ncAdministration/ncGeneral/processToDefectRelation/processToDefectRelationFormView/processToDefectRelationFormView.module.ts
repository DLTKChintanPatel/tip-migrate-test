import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { processToDefectRelationFormViewState } from './processToDefectRelationFormView.state';
import { ProcessToDefectRelationFormView } from './processToDefectRelationFormView.component';
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        processToDefectRelationFormViewState
      ]
    }),
  ],
  declarations: [ProcessToDefectRelationFormView]
})
class ProcessToDefectRelationFormViewModule { }

export { ProcessToDefectRelationFormViewModule };
