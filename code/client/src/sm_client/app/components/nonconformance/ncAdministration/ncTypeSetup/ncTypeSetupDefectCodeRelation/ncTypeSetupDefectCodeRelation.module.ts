import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { NcTypeSetupDefectCodeRelation } from './ncTypeSetupDefectCodeRelation.component';
import { ncTypeSetupDefectCodeRelationState } from './ncTypeSetupDefectCodeRelation.state';
import { GridModule } from '../../../../tipBasicComponents/grid/grid.module';
import { DefectCodeFindFormModule } from '../../../../common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    DefectCodeFindFormModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupDefectCodeRelationState
      ]
    }),
  ],
  declarations: [NcTypeSetupDefectCodeRelation],
  
})
class NcTypeSetupDefectCodeRelationModule { }

export { NcTypeSetupDefectCodeRelationModule };
