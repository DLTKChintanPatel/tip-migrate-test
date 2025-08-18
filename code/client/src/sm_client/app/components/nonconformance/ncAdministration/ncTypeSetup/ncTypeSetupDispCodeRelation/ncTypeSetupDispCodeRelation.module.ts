import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";

import { NcTypeSetupDispCodeRelation } from './ncTypeSetupDispCodeRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ncTypeSetupDispCodeRelationState } from ...;
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DispositionCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    DispositionCodeFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [NcTypeSetupDispCodeRelation],
  
})
class NcTypeSetupDispCodeRelationModule { }

export { NcTypeSetupDispCodeRelationModule };
