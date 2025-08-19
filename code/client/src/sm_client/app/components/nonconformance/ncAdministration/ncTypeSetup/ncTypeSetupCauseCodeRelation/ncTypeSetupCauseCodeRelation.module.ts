import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";

import { NcTypeSetupCauseCodeRelation } from './ncTypeSetupCauseCodeRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ncTypeSetupCauseCodeRelationState } from ...;
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { CauseCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/causeCodeFindForm/causeCodeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    CauseCodeFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [NcTypeSetupCauseCodeRelation],
  
})
class NcTypeSetupCauseCodeRelationModule { }

export { NcTypeSetupCauseCodeRelationModule };
