import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { defectLocationToDefectRelationDefectCodeState } from './defectLocationToDefectRelationDefectCode.state';
import { DefectLocationToDefectRelationDefectCode } from './defectLocationToDefectRelationDefectCode.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        defectLocationToDefectRelationDefectCodeState
      ]
    }),
  ],
  declarations: [DefectLocationToDefectRelationDefectCode]
})
class DefectLocationToDefectRelationDefectCodeModule { }

export { DefectLocationToDefectRelationDefectCodeModule };
