import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { defectLocationToDefectRelationDefectCodeState } from './defectLocationToDefectRelationDefectCode.state';
import { DefectLocationToDefectRelationDefectCode } from './defectLocationToDefectRelationDefectCode.component';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DefectCodeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module';
import { DxTextBoxModule } from "devextreme-angular";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    GridModule,
    DefectCodeFindFormModule,
    DxTextBoxModule,
    CommonModule,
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
