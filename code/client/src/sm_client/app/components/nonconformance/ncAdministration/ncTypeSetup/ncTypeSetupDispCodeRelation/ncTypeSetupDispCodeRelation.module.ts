import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { NcTypeSetupDispCodeRelation } from './ncTypeSetupDispCodeRelation.component';
import { ncTypeSetupDispCodeRelationState } from './ncTypeSetupDispCodeRelation.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DispositionCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    DispositionCodeFindFormModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupDispCodeRelationState
      ]
    }),
  ],
  declarations: [NcTypeSetupDispCodeRelation],
  entryComponents: []
})
class NcTypeSetupDispCodeRelationModule { }

export { NcTypeSetupDispCodeRelationModule };
