import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { processToDefectRelationDefectCodeState } from './processToDefectRelationDefectCode.state';
import { ProcessToDefectRelationDefectCode } from './processToDefectRelationDefectCode.component';
import { GenericCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DefectCodeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module';
import { DxTextBoxModule } from 'devextreme-angular';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    DefectCodeFindFormModule,
    DxTextBoxModule,
    GridModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        processToDefectRelationDefectCodeState
      ]
    }),
  ],
  declarations: [ProcessToDefectRelationDefectCode]
})
class ProcessToDefectRelationDefectCodeModule { }

export { ProcessToDefectRelationDefectCodeModule };
