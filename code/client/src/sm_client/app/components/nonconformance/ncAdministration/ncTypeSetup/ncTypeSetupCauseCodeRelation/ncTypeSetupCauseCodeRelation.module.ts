import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { NcTypeSetupCauseCodeRelation } from './ncTypeSetupCauseCodeRelation.component';
import { ncTypeSetupCauseCodeRelationState } from './ncTypeSetupCauseCodeRelation.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { CauseCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/causeCodeFindForm/causeCodeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    CauseCodeFindFormModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupCauseCodeRelationState
      ]
    }),
  ],
  declarations: [NcTypeSetupCauseCodeRelation],
  entryComponents: []
})
class NcTypeSetupCauseCodeRelationModule { }

export { NcTypeSetupCauseCodeRelationModule };
