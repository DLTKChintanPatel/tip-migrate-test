import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { defectLocationToDefectRelationFormViewState } from './defectLocationToDefectRelationFormView.state';
import { DefectLocationToDefectRelationFormView } from './defectLocationToDefectRelationFormView.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        defectLocationToDefectRelationFormViewState
      ]
    }),
  ],
  declarations: [DefectLocationToDefectRelationFormView]
})
class DefectLocationToDefectRelationFormViewModule { }

export { DefectLocationToDefectRelationFormViewModule };
