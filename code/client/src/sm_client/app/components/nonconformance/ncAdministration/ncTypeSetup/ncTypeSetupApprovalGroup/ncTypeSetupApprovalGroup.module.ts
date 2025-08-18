import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";

import { NcTypeSetupApprovalGroup } from './ncTypeSetupApprovalGroup.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ncTypeSetupApprovalGroupState } from ...;
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        LocationFindFormModule,
    ReassigneeFindFormModule,

  ],
  declarations: [NcTypeSetupApprovalGroup],
  
})
class NcTypeSetupApprovalGroupModule { }

export { NcTypeSetupApprovalGroupModule };
