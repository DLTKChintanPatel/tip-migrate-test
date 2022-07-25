import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { factoryToDefectRelationDefectCodeState } from './factoryToDefectRelationDefectCode.state';
import { FactoryToDefectRelationDefectCode } from './factoryToDefectRelationDefectCode.component';
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { CommonModule } from "@angular/common";
import { DxTextBoxModule } from "devextreme-angular";
import { DefectCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module";

@NgModule({
  imports: [
    GridModule,
    CommonModule,
    DxTextBoxModule,
    DefectCodeFindFormModule,
    UIRouterModule.forChild({
      states: [
        factoryToDefectRelationDefectCodeState
      ]
    }),
  ],
  declarations: [FactoryToDefectRelationDefectCode]
})
class FactoryToDefectRelationDefectCodeModule { }

export { FactoryToDefectRelationDefectCodeModule };
